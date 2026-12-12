from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def api_root(request):
    return JsonResponse(
        {
            "name": "Shamba Connect",
            "place": "Eldoret, Kenya",
            "currency": "KSh",
            "products": request.build_absolute_uri("/api/products/"),
            "orders": request.build_absolute_uri("/api/orders/"),
        }
    )


admin.site.site_header = "Shamba Connect"
admin.site.site_title = "Shamba Connect"
admin.site.index_title = "Eldoret produce"

urlpatterns = [
    path("", api_root),
    path("admin/", admin.site.urls),
    path("api/", include("products.urls")),
    path("api/", include("orders.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
