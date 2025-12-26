from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Carro, Ciudad, Viaje, Product


# -----------------------
#   SERIALIZER PRODUCT
# -----------------------
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


# -----------------------
#   SERIALIZER CARRO
# -----------------------
class CarroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Carro
        fields = '__all__'

    def validate_placa(self, value):
        if self.instance and self.instance.placa == value:
            return value

        if Carro.objects.filter(placa=value).exists():
            raise serializers.ValidationError("La placa ya está registrada.")

        return value


# -----------------------
#   SERIALIZER CIUDAD
# -----------------------
class CiudadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ciudad
        fields = '__all__'


# -----------------------
#   SERIALIZER VIAJE
# -----------------------
class ViajeSerializer(serializers.ModelSerializer):

    carro_placa = serializers.CharField(source="carro.placa", read_only=True)
    ciudad_origen_nombre = serializers.CharField(source="ciudad_origen.nombre", read_only=True)
    ciudad_destino_nombre = serializers.CharField(source="ciudad_destino.nombre", read_only=True)

    tiempo_horas = serializers.IntegerField(required=False, allow_null=True)

    class Meta:
        model = Viaje
        fields = '__all__'

    def validate(self, data):

        tiempo = data.get("tiempo_horas")
        if tiempo is not None and tiempo <= 0:
            raise serializers.ValidationError("El tiempo debe ser mayor a 0.")

        if data["ciudad_origen"] == data["ciudad_destino"]:
            raise serializers.ValidationError(
                "La ciudad origen y destino no pueden ser iguales."
            )

        carro = data.get("carro")
        fecha = data.get("fecha")

        viaje_actual = self.instance.id if self.instance else None

        if Viaje.objects.filter(
            carro=carro, fecha=fecha
        ).exclude(id=viaje_actual).exists():
            raise serializers.ValidationError(
                f"El carro {carro.placa} ya tiene un viaje registrado para la fecha {fecha}."
            )

        return data


# -----------------------
#   SERIALIZER REGISTER
# -----------------------
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email'),
            password=validated_data['password']
        )
        return user


# -----------------------
#   SERIALIZER USER (ROLE)
# -----------------------
class UserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()  # 1 = admin, 0 = usuario normal

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role']

    def get_role(self, obj):
        return 1 if obj.is_superuser else 0
