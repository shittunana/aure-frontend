from django.contrib import admin
from .models import Ingredient, Product, Category, Brand, SkinType, SkinConcern

admin.site.register(Product)
admin.site.register(Category)
admin.site.register(Brand)
admin.site.register(SkinType)
admin.site.register(SkinConcern)
admin.site.register(Ingredient)