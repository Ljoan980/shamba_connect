from django.db import models

from farmers.models import Farmer


class Product(models.Model):
    UNIT_CHOICES = [
        ("kg", "kg"),
        ("head", "head"),
        ("bunch", "bunch"),
        ("bag", "bag"),
        ("tray", "tray"),
    ]

    name = models.CharField(max_length=120)
    price = models.DecimalField(max_digits=10, decimal_places=2, help_text="Price in KSh")
    quantity = models.PositiveIntegerField(default=0)
    unit = models.CharField(max_length=20, choices=UNIT_CHOICES, default="kg")
    image = models.ImageField(upload_to="products/", blank=True, null=True)
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE, related_name="products")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name", "id"]

    def __str__(self):
        return f"{self.name} · KSh {self.price}"
