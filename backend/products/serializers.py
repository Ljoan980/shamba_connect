import re

from rest_framework import serializers

from farmers.models import Farmer
from .models import Product


class FarmerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Farmer
        fields = ["id", "name", "phone", "location"]


class ProductSerializer(serializers.ModelSerializer):
    farmer = FarmerSerializer(read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "price",
            "quantity",
            "unit",
            "image",
            "farmer",
            "created_at",
        ]

    def get_image(self, obj):
        if not obj.image:
            return None
        request = self.context.get("request")
        url = obj.image.url
        if request is not None:
            return request.build_absolute_uri(url)
        return url


class ProductCreateSerializer(serializers.ModelSerializer):
    farmer_name = serializers.CharField(max_length=120, write_only=True)
    farmer_phone = serializers.CharField(max_length=20, write_only=True)
    farmer_location = serializers.CharField(max_length=160, write_only=True)

    class Meta:
        model = Product
        fields = [
            "name",
            "price",
            "quantity",
            "unit",
            "image",
            "farmer_name",
            "farmer_phone",
            "farmer_location",
        ]

    def validate_name(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Enter the crop name.")
        return cleaned

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError("Price must be greater than 0 KSh.")
        return value

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

    def validate_farmer_name(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Enter the farmer's name.")
        return cleaned

    def validate_farmer_phone(self, value):
        digits = re.sub(r"\D", "", value)
        if len(digits) < 9 or len(digits) > 15:
            raise serializers.ValidationError("Enter a valid phone number.")
        return value.strip()

    def validate_farmer_location(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Enter the farm location.")
        return cleaned

    def create(self, validated_data):
        name = validated_data.pop("farmer_name")
        phone = validated_data.pop("farmer_phone")
        location = validated_data.pop("farmer_location")
        farmer, created = Farmer.objects.get_or_create(
            phone=phone,
            defaults={"name": name, "location": location},
        )
        if not created:
            farmer.name = name
            farmer.location = location
            farmer.save(update_fields=["name", "location"])
        return Product.objects.create(farmer=farmer, **validated_data)
