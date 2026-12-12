from rest_framework import generics, status
from rest_framework.response import Response

from .serializers import OrderCreateSerializer, OrderSerializer


class OrderCreateView(generics.CreateAPIView):
    serializer_class = OrderCreateSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        output = OrderSerializer(order, context={"request": request})
        return Response(output.data, status=status.HTTP_201_CREATED)
        from .mpesa import stk_push
from django.http import JsonResponse
import json
from django.views.decorators.csrf import csrf_exempt
from .mpesa import stk_push

@csrf_exempt
def pay_with_mpesa(request):
    if request.method == "POST":
        data = json.loads(request.body)
        phone = data.get("phone")
        amount = data.get("amount", 10)  # default 10 bob for testing
        result = stk_push(phone, amount)
        return JsonResponse(result)
    return JsonResponse({"error": "Use POST"})


@csrf_exempt
def mpesa_callback(request):
    if request.method == "POST":
        data = json.loads(request.body)
        print("CALLBACK RECEIVED:", data)

        # Safaricom sends this
        stk = data.get("Body", {}).get("stkCallback", {})
        result_code = stk.get("ResultCode")
        checkout_id = stk.get("CheckoutRequestID")

        if result_code == 0:
            print(f"PAYMENT SUCCESS for {checkout_id}")
            # TODO: Here you will change Order to Paid
        else:
            print(f"PAYMENT FAILED/CANCELLED for {checkout_id}")

        return JsonResponse({"ResultCode": 0, "ResultDesc": "Accepted"})
    return JsonResponse({"error": "Only POST allowed"})