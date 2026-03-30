from rest_framework import serializers
from .models import Cocktail, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class CocktailSerializer(serializers.ModelSerializer):
    # Щоб замість ID категорії (напр. 1) показувало назву ("Long Drink")
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Cocktail
        fields = ['id', 'title', 'description', 'ingredients', 'recipe', 'image', 'category', 'category_name', 'is_alcoholic']