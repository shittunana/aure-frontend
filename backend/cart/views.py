from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Cart, CartItem
from .serializers import CartSerializer
from products.models import Product


def parse_quantity(value, default=1):
    """Return a positive whole number, or None if the value is invalid."""
    try:
        quantity = int(value if value is not None else default)
    except (TypeError, ValueError):
        return None
    return quantity if quantity >= 1 else None


class CartView(APIView):
    """
    GET /api/cart/       -- see everything in the drawer
    POST /api/cart/      -- add an item {product_id, quantity}
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return Response(CartSerializer(cart).data)

    def post(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        product = get_object_or_404(Product, id=request.data.get('product_id'))
        quantity = parse_quantity(request.data.get('quantity'))
        if quantity is None:
            return Response({'detail': 'Quantity must be a whole number of 1 or more.'},
                            status=status.HTTP_400_BAD_REQUEST)

        item, created = CartItem.objects.get_or_create(
            cart=cart, product=product, defaults={'quantity': 0}
        )
        new_quantity = item.quantity + quantity
        if new_quantity > product.stock:
            if created:
                item.delete()
            return Response({'detail': f'Only {product.stock} in stock.'},
                            status=status.HTTP_400_BAD_REQUEST)

        item.quantity = new_quantity
        item.save()
        return Response(CartSerializer(cart).data, status=status.HTTP_201_CREATED)


class CartItemDetailView(APIView):
    """
    PATCH /api/cart/items/<id>/  -- change quantity {quantity}
    DELETE /api/cart/items/<id>/ -- remove item
    """
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, item_id):
        item = get_object_or_404(CartItem, id=item_id, cart__user=request.user)
        quantity = parse_quantity(request.data.get('quantity'), default=item.quantity)
        if quantity is None:
            return Response({'detail': 'Quantity must be a whole number of 1 or more.'},
                            status=status.HTTP_400_BAD_REQUEST)
        if quantity > item.product.stock:
            return Response({'detail': f'Only {item.product.stock} in stock.'},
                            status=status.HTTP_400_BAD_REQUEST)

        item.quantity = quantity
        item.save()
        return Response(CartSerializer(item.cart).data)

    def delete(self, request, item_id):
        CartItem.objects.filter(id=item_id, cart__user=request.user).delete()
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return Response(CartSerializer(cart).data)