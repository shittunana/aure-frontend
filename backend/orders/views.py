from django.db import transaction
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from cart.models import Cart
from products.models import Product
from .models import Order, OrderItem
from .serializers import OrderSerializer


class OrderListView(generics.ListCreateAPIView):
    """
    GET  /api/orders/ -- powers /account/orders, each with its status.
    POST /api/orders/ -- checkout: turns the cart into an order.
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).order_by('-created_at')

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        with transaction.atomic():
            cart = Cart.objects.filter(user=request.user).first()
            cart_items = list(cart.items.select_related('product')) if cart else []
            if not cart_items:
                return Response({'detail': 'Your cart is empty.'},
                                status=status.HTTP_400_BAD_REQUEST)

            # Lock the products so two checkouts can't both take the last items.
            products = Product.objects.select_for_update().filter(
                id__in=[item.product_id for item in cart_items]
            )
            products_by_id = {p.id: p for p in products}

            total = 0
            for item in cart_items:
                product = products_by_id[item.product_id]
                if not product.is_active:
                    return Response({'detail': f'{product.name} is no longer available.'},
                                    status=status.HTTP_400_BAD_REQUEST)
                if item.quantity > product.stock:
                    return Response({'detail': f'Only {product.stock} of {product.name} in stock.'},
                                    status=status.HTTP_400_BAD_REQUEST)
                total += product.price * item.quantity

            order = serializer.save(user=request.user, total_amount=total)

            for item in cart_items:
                product = products_by_id[item.product_id]
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    price=product.price,
                    quantity=item.quantity,
                )
                product.stock -= item.quantity
                product.save(update_fields=['stock'])

            cart.items.all().delete()

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderDetailView(generics.RetrieveAPIView):
    """GET /api/orders/<order_number>/ -- powers /checkout/success and order detail views."""
    serializer_class = OrderSerializer
    lookup_field = 'order_number'
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)