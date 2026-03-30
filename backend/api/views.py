from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from .models import Cocktail, Category
from .serializers import CocktailSerializer, CategorySerializer

# 1. Отримати список категорій
class CategoryList(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

# 2. Отримати список коктейлів (з пошуком і фільтрами)
class CocktailList(generics.ListAPIView):
    queryset = Cocktail.objects.all()
    serializer_class = CocktailSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category', 'is_alcoholic'] # Дозволяє фільтрувати: ?category=1&is_alcoholic=true

# 3. Отримати один коктейль детально
class CocktailDetail(generics.RetrieveAPIView):
    queryset = Cocktail.objects.all()
    serializer_class = CocktailSerializer