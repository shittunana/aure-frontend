import uuid
from django.conf import settings
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from orders.models import Order
from orders.serializers import OrderSerializer
from .models import Payment


def paystack_is_configured():
    """True once a Paystack secret key has been added to settings."""
    return bool(getattr(settings, 'PAYSTACK_SECRET_KEY', ''))


class InitializePaymentView(APIView):
    """
    POST /api/payments/initialize/   body: {"order_number": "AURE-XXXXXXXX"}
    Starts a payment for an order that already exists (created by POST /api/orders/).
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order = get_object_or_404(
            Order, order_number=request.data.get('order_number'), user=request.user
        )
        if order.status != 'pending':
            return Response({'detail': 'This order is not awaiting payment.'},
                            status=status.HTTP_400_BAD_REQUEST)

        if paystack_is_configured():
            return Response({'detail': 'Real Paystack payments are not connected yet.'},
                            status=status.HTTP_501_NOT_IMPLEMENTED)

        # Fake mode: a new reference each attempt, reusing the order's one Payment record.
        reference = f"AURE-PAY-{uuid.uuid4().hex[:10]}"
        payment, _ = Payment.objects.update_or_create(
            order=order,
            defaults={'reference': reference, 'amount': order.total_amount, 'is_successful': False},
        )

        frontend_url = getattr(settings, 'FRONTEND_URL', 'http://localhost:3000')
        return Response({
            'order_number': order.order_number,
            'payment_reference': payment.reference,
            'amount': payment.amount,
            'fake_mode': True,
            # Stand-in for Paystack's authorization_url.
            'authorization_url': f"{frontend_url}/checkout/success?reference={payment.reference}",
        }, status=status.HTTP_201_CREATED)


class VerifyPaymentView(APIView):
    """
    GET /api/payments/verify/<reference>/
    Marks the order as paid. In fake mode this only works while DEBUG is on,
    so nobody can get free orders on a live server.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, reference):
        payment = get_object_or_404(Payment, reference=reference, order__user=request.user)

        if payment.is_successful:
            return Response({'order': OrderSerializer(payment.order).data})

        if paystack_is_configured():
            return Response({'detail': 'Real Paystack verification is not connected yet.'},
                            status=status.HTTP_501_NOT_IMPLEMENTED)

        if not settings.DEBUG:
            return Response({'detail': 'Payments are not available yet.'},
                            status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            payment.is_successful = True
            payment.save()
            order = payment.order
            order.status = 'paid'
            order.save()

        return Response({'order': OrderSerializer(order).data})