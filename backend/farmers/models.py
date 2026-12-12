from django.db import models


class Farmer(models.Model):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20, unique=True)
    location = models.CharField(max_length=160)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} · {self.location}"
