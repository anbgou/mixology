from django.urls import path
from .views import CocktailList, CocktailDetail, CategoryList

urlpatterns = [
    path('categories/', CategoryList.as_view(), name='category-list'),
    path('cocktails/', CocktailList.as_view(), name='cocktail-list'),
    path('cocktails/<int:pk>/', CocktailDetail.as_view(), name='cocktail-detail'),
]