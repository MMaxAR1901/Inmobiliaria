"""Vistas delgadas: delegan en services y selectors."""
from .serializers import AmenidadSerializer, PropiedadSerializer, TipoPropiedadSerializer
from ..models import Propiedad, Amenidad, TipoPropiedad
from rest_framework import viewsets

class AmenidadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo Amenidad."""
    queryset = Amenidad.objects.all()
    serializer_class = AmenidadSerializer
    
class PropiedadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo Propiedad."""
    queryset = Propiedad.objects.all()
    serializer_class = PropiedadSerializer

class TipoPropiedadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo TipoPropiedad."""
    queryset = TipoPropiedad.objects.all()
    serializer_class = TipoPropiedadSerializer