from rest_framework import serializers
from django.contrib.auth.models import User  # <-- ДОДАЙ ЦЕЙ ІМПОРТ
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


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']
        # Пароль приймаємо, але ніколи не віддаємо назад (безпека!)
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        # Використовуємо create_user, щоб Django захешував (зашифрував) пароль
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        return user