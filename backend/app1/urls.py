from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_user, name='register'),
    path('cart/', views.get_cart, name='get_cart'),
    path('cart/add/', views.add_to_cart, name='add_to_cart'),
    path('cart/checkout/', views.add_to_cart, name='checkout'),  # ✅ reuse add_to_cart for checkout
    path('cart/delete/<int:pk>/', views.delete_item, name='delete_item'),
]
