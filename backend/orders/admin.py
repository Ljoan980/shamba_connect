from django.contrib import admin

from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("unit_price",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "buyer_name", "phone", "total", "status", "created_at")
    list_filter = ("status",)
    search_fields = ("buyer_name", "phone")
    inlines = [OrderItemInline]
