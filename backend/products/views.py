from rest_framework import generics, status
from rest_framework.response import Response

from .models import Product
from .serializers import ProductCreateSerializer, ProductSerializer


class ProductListCreateView(generics.ListCreateAPIView):
    queryset = Product.objects.select_related("farmer")

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ProductCreateSerializer
        return ProductSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        product = serializer.save()
        output = ProductSerializer(product, context={"request": request})
        return Response(output.data, status=status.HTTP_201_CREATED)
