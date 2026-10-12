from decimal import Decimal
from django.utils.text import slugify
from django.core.management.base import BaseCommand
from products.models import Product, Category, Brand


PRODUCTS = [
    {"name": "CeraVe Foaming Facial Cleanser", "brand": "CeraVe", "price": "13500", "category": "Cleanser"},
    {"name": "CeraVe Moisturizing Cream", "brand": "CeraVe", "price": "11500", "category": "Moisturizer"},
    {"name": "Dove Vanilla and Shea Butter Beauty Bar", "brand": "Dove", "price": "8500", "category": "Soap"},
    {"name": "Dove Dry Spray Anti-perspirant", "brand": "Dove", "price": "10500", "category": "Deodorant"},
    {"name": "COSRX Hyaluronic Acid Intensive Cream", "brand": "COSRX", "price": "12900", "category": "Moisturizer"},
    {"name": "Dove Vanilla and Shea Butter Scrub", "brand": "Dove", "price": "5900", "category": "Scrub"},
    {"name": "CeraVe Facial Moisturizing PM Lotion", "brand": "CeraVe", "price": "14900", "category": "Moisturizer"},
    {"name": "COSRX Propolis Synergy Toner", "brand": "COSRX", "price": "17900", "category": "Toner"},
    {"name": "CeraVe Hydrating Facial Cleanser", "brand": "CeraVe", "price": "14500", "category": "Cleanser"},
    {"name": "CeraVe Skin Renewing Retinol Serum", "brand": "CeraVe", "price": "18500", "category": "Serums"},
    {"name": "COSRX Low pH Good Morning Gel Cleanser", "brand": "COSRX", "price": "11000", "category": "Cleanser"},
    {"name": "COSRX AHA/BHA Clarifying Treatment Toner", "brand": "COSRX", "price": "13500", "category": "Toner"},
    {"name": "COSRX Hyaluronic Acid Hydra Power Essence", "brand": "COSRX", "price": "15000", "category": "Toner"},
    {"name": "Dove Whole Body Deo (Coconut Vanilla)", "brand": "Dove", "price": "9500", "category": "Deodorant"},
    {"name": "Dove Original Beauty Bar (8 Pack)", "brand": "Dove", "price": "12500", "category": "Soap"},
]


class Command(BaseCommand):
    help = "Seeds the database with the 15 real AURE products from the frontend."

    def handle(self, *args, **options):
        created_count = 0
        skipped_count = 0

        for item in PRODUCTS:
            slug = slugify(item["name"])

            if Product.objects.filter(slug=slug).exists():
                self.stdout.write(f"Skipped (already exists): {item['name']}")
                skipped_count += 1
                continue

            brand, _ = Brand.objects.get_or_create(
                name=item["brand"],
                defaults={"slug": slugify(item["brand"])},
            )
            category, _ = Category.objects.get_or_create(
                name=item["category"],
                defaults={"slug": slugify(item["category"])},
            )

            Product.objects.create(
                name=item["name"],
                slug=slug,
                description="",
                price=Decimal(item["price"]),
                stock=20,
                category=category,
                brand=brand,
                is_active=True,
            )
            self.stdout.write(self.style.SUCCESS(f"Created: {item['name']}"))
            created_count += 1

        self.stdout.write(self.style.SUCCESS(
            f"\nDone. Created {created_count}, skipped {skipped_count} (already existed)."
        ))