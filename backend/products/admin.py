from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "price", "quantity", "unit", "farmer")
    list_filter = ("unit",)
    search_fields = ("name", "farmer__name", "farmer__location")
