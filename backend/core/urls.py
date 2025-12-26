from django.urls import path, include
from rest_framework.routers import DefaultRouter

from core.views import (
    ProductViewSet,
    CarroViewSet,
    ViajeViewSet,
    CiudadViewSet,
    UserViewSet,          # <-- Asegúrate de importar
    login_view,
    register_view,
    crear_varios_carros,
    crear_varias_ciudades,
    crear_varios_viajes
)

# -----------------------
# Router
# -----------------------
router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'carros', CarroViewSet)
router.register(r'viajes', ViajeViewSet)
router.register(r'ciudades', CiudadViewSet)
router.register(r'users', UserViewSet)   # <-- Registro de usuarios

# -----------------------
# URL Patterns
# -----------------------
urlpatterns = [

    # -----------------------
    # AUTH
    # -----------------------
    path('login/', login_view, name='login'),
    path('register/', register_view, name='register'),

    # -----------------------
    # BULK
    # -----------------------
    path('carros/bulk/', crear_varios_carros, name='bulk_carros'),
    path('ciudades/bulk/', crear_varias_ciudades, name='bulk_ciudades'),
    path('viajes/bulk/', crear_varios_viajes, name='bulk_viajes'),

    # -----------------------
    # API NORMAL
    # -----------------------
    path('api/', include(router.urls)),   # <-- Todas las rutas de los viewsets van aquí
]
