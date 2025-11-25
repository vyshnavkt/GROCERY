from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_user, name='register'),
    path('cart/', views.get_cart, name='get_cart'),
    path('cart/checkout/', views.checkout, name='checkout'),
    path('cart/delete/<int:pk>/', views.delete_item, name='delete_item'),
]
