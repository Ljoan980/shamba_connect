from django.urls import path

from .views import OrderCreateView, pay_with_mpesa, mpesa_callback

urlpatterns = [
    path("orders/", OrderCreateView.as_view(), name="order-create"),
    path("pay/",pay_with_mpesa, name="pay_mpesa"),
    path("callback/", mpesa_callback, name="mpesa_callback"),
]
