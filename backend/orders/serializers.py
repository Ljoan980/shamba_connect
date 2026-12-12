import re
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from products.models import Product
from .models import Order, OrderItem


class OrderItemInputSerializer(serializers.Serializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    quantity = serializers.IntegerField(min_value=1)


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    unit = serializers.CharField(source="product.unit", read_only=True)
    line_total = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = ["product", "product_name", "unit", "quantity", "unit_price", "line_total"]

    def get_line_total(self, obj):
        return obj.unit_price * obj.quantity


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ["id", "buyer_name", "phone", "total", "status", "created_at", "items"]


class OrderCreateSerializer(serializers.ModelSerializer):
    items = OrderItemInputSerializer(many=True, write_only=True)

    class Meta:
        model = Order
        fields = ["buyer_name", "phone", "items"]

    def validate_buyer_name(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Enter the buyer's name.")
        return cleaned

    def validate_phone(self, value):
        digits = re.sub(r"\D", "", value)
        if len(digits) < 9 or len(digits) > 15:
            raise serializers.ValidationError("Enter a valid phone number.")
        return value.strip()

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError("Add at least one crop.")
        merged = {}
        for item in items:
            product = item["product"]
            bucket = merged.get(product.pk)
            if bucket is None:
                merged[product.pk] = {"product": product, "quantity": item["quantity"]}
            else:
                bucket["quantity"] += item["quantity"]
        return list(merged.values())

    def create(self, validated_data):
        items = validated_data.pop("items")
        with transaction.atomic():
            order = Order.objects.create(total=Decimal("0.00"), **validated_data)
            total = Decimal("0.00")
            for item in items:
                product = Product.objects.select_for_update().get(pk=item["product"].pk)
                qty = item["quantity"]
                if qty > product.quantity:
                    raise serializers.ValidationError(
                        {
                            "items": (
                                f"Only {product.quantity} {product.unit} of "
                                f"{product.name} left."
                            )
                        }
                    )
                product.quantity -= qty
                product.save(update_fields=["quantity"])
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=qty,
                    unit_price=product.price,
                )
                total += product.price * qty
            order.total = total
            order.save(update_fields=["total"])
        return order
