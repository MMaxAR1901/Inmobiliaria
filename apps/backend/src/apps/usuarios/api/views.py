"""Vistas delgadas: delegan en services y selectors."""
from .serializers import UsuarioSerializer
from ..models.usuario import Usuario
from rest_framework import viewsets

class UserViewSet(viewsets.ModelViewSet):
    """Vista para el modelo Usuario."""
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer