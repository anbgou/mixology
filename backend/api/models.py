from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Cocktail(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    ingredients = models.TextField(help_text="Список інгредієнтів")
    recipe = models.TextField(help_text="Інструкція")
    # Фото може бути пустим, зберігається в папці cocktails
    image = models.ImageField(upload_to='cocktails/', blank=True, null=True)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='cocktails')
    is_alcoholic = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title