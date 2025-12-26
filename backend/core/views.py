from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate, login   # ✅ SE AGREGA login
from django.contrib.auth.models import User

from .models import Carro, Viaje, Ciudad, Product
from .serializers import (
    CarroSerializer,
    ViajeSerializer,
    CiudadSerializer,
    ProductSerializer,
    RegisterSerializer
)


# -----------------------
#   LOGIN ✅ CORREGIDO (ACTUALIZA last_login)
# -----------------------
@api_view(['POST'])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(request, username=username, password=password)

    if user is not None:
        login(request, user)  # ✅ ESTO ACTUALIZA last_login

        return Response({
            "message": "Login exitoso",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }, status=200)

    return Response({"error": "Usuario o contraseña inválidos"}, status=401)


# -----------------------
#   REGISTER
# -----------------------
@api_view(['POST'])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Usuario registrado correctamente"}, status=201)
    return Response(serializer.errors, status=400)


# -----------------------
#   VIEWSETS
# -----------------------
class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class CarroViewSet(viewsets.ModelViewSet):
    queryset = Carro.objects.all()
    serializer_class = CarroSerializer


class ViajeViewSet(viewsets.ModelViewSet):
    queryset = Viaje.objects.all()
    serializer_class = ViajeSerializer

    def get_queryset(self):
        placa = self.request.query_params.get('placa')
        if placa:
            return Viaje.objects.filter(carro__placa=placa)
        return super().get_queryset()


class CiudadViewSet(viewsets.ModelViewSet):
    queryset = Ciudad.objects.all()
    serializer_class = CiudadSerializer


# -----------------------
#   USUARIOS
# -----------------------
from rest_framework.serializers import ModelSerializer

class UserSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


# -----------------------
#   BULK CARROS
# -----------------------
@api_view(['POST'])
def crear_varios_carros(request):
    serializer = CarroSerializer(data=request.data, many=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


# -----------------------
#   BULK CIUDADES
# -----------------------
@api_view(['POST'])
def crear_varias_ciudades(request):
    serializer = CiudadSerializer(data=request.data, many=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


# -----------------------
#   BULK VIAJES
# -----------------------
@api_view(['POST'])
def crear_varios_viajes(request):
    serializer = ViajeSerializer(data=request.data, many=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)
