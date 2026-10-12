from django.db import models
from orders.models import Order


class Payment(models.Model):
    """Tracks the payment attempt for an order (the Paystack-style transaction)."""
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name='payment')
    reference = models.CharField(max_length=100, unique=True)  # Paystack transaction reference
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    is_successful = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
