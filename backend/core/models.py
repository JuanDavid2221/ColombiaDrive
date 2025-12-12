from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField()

    def __str__(self):
        return self.name
# ---------------------------
#   MODELO: Carro
# ---------------------------
class Carro(models.Model):
    placa = models.CharField(max_length=10, unique=True)
    color = models.CharField(max_length=30)
    fecha_ingreso = models.DateField()

    def __str__(self):
        return self.placa


# ---------------------------
#   MODELO: Ciudad
# ---------------------------
class Ciudad(models.Model):
    nombre = models.CharField(max_length=100)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return self.nombre


# ---------------------------
#   MODELO: Viaje
# ---------------------------
class Viaje(models.Model):
    carro = models.ForeignKey(Carro, on_delete=models.CASCADE)
    ciudad_origen = models.ForeignKey(
        Ciudad, related_name="ciudad_origen", on_delete=models.CASCADE
    )
    ciudad_destino = models.ForeignKey(
        Ciudad, related_name="ciudad_destino", on_delete=models.CASCADE
    )
    tiempo_horas = models.FloatField()
    fecha = models.DateField()

    def __str__(self):
        return f"{self.carro.placa} - {self.ciudad_origen} → {self.ciudad_destino}"
