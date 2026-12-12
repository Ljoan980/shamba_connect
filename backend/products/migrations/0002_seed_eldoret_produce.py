from decimal import Decimal

from django.db import migrations


SAMPLE = [
    {
        "farmer": ("Jane Chebet", "0712345601", "Langas, Eldoret"),
        "name": "Maize",
        "price": Decimal("70.00"),
        "quantity": 500,
        "unit": "kg",
    },
    {
        "farmer": ("Peter Kiprop", "0722118440", "Kipkaren, Eldoret"),
        "name": "Potatoes",
        "price": Decimal("85.00"),
        "quantity": 320,
        "unit": "kg",
    },
    {
        "farmer": ("Mercy Jepkemboi", "0701556219", "Huruma, Eldoret"),
        "name": "Cabbage",
        "price": Decimal("60.00"),
        "quantity": 140,
        "unit": "head",
    },
    {
        "farmer": ("David Kiptoo", "0740882173", "Chepkoilel, Eldoret"),
        "name": "Tomatoes",
        "price": Decimal("130.00"),
        "quantity": 180,
        "unit": "kg",
    },
    {
        "farmer": ("Grace Cherono", "0711903662", "Kapseret, Eldoret"),
        "name": "Onions",
        "price": Decimal("100.00"),
        "quantity": 260,
        "unit": "kg",
    },
]


def seed_produce(apps, schema_editor):
    Farmer = apps.get_model("farmers", "Farmer")
    Product = apps.get_model("products", "Product")
    if Product.objects.exists():
        return
    for row in SAMPLE:
        farmer_name, phone, location = row["farmer"]
        farmer, _ = Farmer.objects.get_or_create(
            phone=phone,
            defaults={"name": farmer_name, "location": location},
        )
        Product.objects.create(
            name=row["name"],
            price=row["price"],
            quantity=row["quantity"],
            unit=row["unit"],
            farmer=farmer,
        )


def unseed_produce(apps, schema_editor):
    Farmer = apps.get_model("farmers", "Farmer")
    Product = apps.get_model("products", "Product")
    phones = [row["farmer"][1] for row in SAMPLE]
    Product.objects.filter(farmer__phone__in=phones, name__in=[row["name"] for row in SAMPLE]).delete()
    Farmer.objects.filter(phone__in=phones).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("products", "0001_initial"),
        ("farmers", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(seed_produce, unseed_produce),
    ]
