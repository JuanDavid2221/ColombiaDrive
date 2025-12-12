"""
URL configuration for prueba project.
"""

from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

# -----------------------
# Views desde core
# -----------------------
from core.views import (
    ProductViewSet,
    CarroViewSet,
    ViajeViewSet,
    CiudadViewSet,
    login_view,
    register_view,
    crear_varios_carros,
    crear_varias_ciudades,
    crear_varios_viajes,
)

# -----------------------
# Router
# -----------------------
router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'carros', CarroViewSet)
router.register(r'viajes', ViajeViewSet)
router.register(r'ciudades', CiudadViewSet)

# -----------------------
# URL Patterns
# -----------------------
urlpatterns = [

    # ✅ ADMIN
    path('admin/', admin.site.urls),

    # -----------------------
    # ✅ AUTH NORMAL
    # -----------------------
    path('api/login/', login_view, name='login'),
    path('api/register/', register_view, name='register'),

    # -----------------------
    # ✅ AUTH CON GOOGLE (DJ-REST-AUTH + ALLAUTH)
    # -----------------------
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),
    path('accounts/', include('allauth.urls')),  # ⬅️ NECESARIO PARA GOOGLE

    # -----------------------
    # ✅ BULK
    # -----------------------
    path('api/carros/bulk/', crear_varios_carros, name='bulk_carros'),
    path('api/ciudades/bulk/', crear_varias_ciudades, name='bulk_ciudades'),
    path('api/viajes/bulk/', crear_varios_viajes, name='bulk_viajes'),

    # -----------------------
    # ✅ VIEWSETS
    # -----------------------
    path('api/', include(router.urls)),
]
