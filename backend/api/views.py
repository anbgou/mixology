from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from django.contrib.auth.models import User  # <-- ДОДАЙ ЦЕЙ ІМПОРТ
from .models import Cocktail, Category
from .serializers import CocktailSerializer, CategorySerializer, UserSerializer # <-- ДОДАЙ UserSerializer

# 1. Отримати список категорій
class CategoryList(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

# 2. Отримати список коктейлів (з пошуком і фільтрами)
class CocktailList(generics.ListAPIView):
    queryset = Cocktail.objects.all()
    serializer_class = CocktailSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category', 'is_alcoholic'] 

# 3. Отримати один коктейль детально
class CocktailDetail(generics.RetrieveAPIView):
    queryset = Cocktail.objects.all()
    serializer_class = CocktailSerializer


# 4. Отримати список юзерів (GET) і створити нового (POST)
class UserList(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

# 5. Отримати (GET), оновити (PATCH/PUT) або видалити (DELETE) одного юзера по ID
class UserDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer