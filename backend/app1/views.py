from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from .serializers import CartItemSerializer
from .serializers import CartItem


@api_view(['POST'])
def register_user(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not password:
        return Response({'error': 'Username and password required'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, email=email, password=password)
    return Response({'message': 'User registered successfully!'}, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def get_cart(request):
    items = CartItem.objects.all()
    serializer = CartItemSerializer(items, many=True)
    return Response(serializer.data)
@api_view(['POST'])
def checkout(request):
    data = request.data

    if not isinstance(data, list):
        return Response({"error": "Expected a list of items"}, status=400)

    saved_items = []

    for item in data:
        serializer = CartItemSerializer(data=item)
        if serializer.is_valid():
            serializer.save()
            saved_items.append(serializer.data)
        else:
            return Response(serializer.errors, status=400)

    return Response(
        {"message": "Checkout successful", "items": saved_items},
        status=201
    )



@api_view(['DELETE'])
def delete_item(request, pk):
    try:
        item = CartItem.objects.get(pk=pk)
        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
    except CartItem.DoesNotExist:
        return Response({'error': 'Item not found'}, status=status.HTTP_404_NOT_FOUND)
