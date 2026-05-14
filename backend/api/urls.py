from django.urls import path
from .views import CocktailList, CocktailDetail, CategoryList, UserList, UserDetail
urlpatterns = [
    path('categories/', CategoryList.as_view(), name='category-list'),
    path('cocktails/', CocktailList.as_view(), name='cocktail-list'),
    path('cocktails/<int:pk>/', CocktailDetail.as_view(), name='cocktail-detail'),
    path('users/', UserList.as_view(), name='user-list'),
    path('users/<int:pk>/', UserDetail.as_view(), name='user-detail'),
]