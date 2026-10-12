from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product_name', 'price', 'quantity']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'status', 'shipping_full_name', 'shipping_address',
            'shipping_city', 'shipping_state', 'shipping_postal_code', 'shipping_phone',
            'total_amount', 'created_at', 'items',
        ]
        read_only_fields = ['order_number', 'status', 'total_amount', 'created_at']
