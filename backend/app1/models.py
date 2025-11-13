from django.db import models

# Create your models here.
class User(models.Model):
    username=models.CharField(max_length=100)
    email= models.EmailField( max_length=25)
    password=models.IntegerField()
    
    def __str__(self):
        return self.username

# class CartItem(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     product_name = models.CharField(max_length=100)
#     price = models.DecimalField(max_digits=10, decimal_places=2)
#     quantity = models.PositiveIntegerField(default=1)
#     image = models.URLField(blank=True, null=True)

#     def __str__(self):
#         return f"{self.product_name} ({self.quantity})"  
  
# from django.db import models
# from django.contrib.auth.models import User

# class CartItem(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     product_name = models.CharField(max_length=255)
#     price = models.DecimalField(max_digits=10, decimal_places=2)
#     quantity = models.PositiveIntegerField(default=1)
#     image = models.URLField(max_length=500)
#     added_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.product_name} (x{self.quantity})"
from django.db import models
from django.contrib.auth.models import User

class CartItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    product_name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)
    image = models.URLField(blank=True, null=True)

    def __str__(self):
        return f"{self.product_name} (x{self.quantity})"



      