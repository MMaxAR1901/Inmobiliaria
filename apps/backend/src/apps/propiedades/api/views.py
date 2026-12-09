"""Vistas delgadas: delegan en services y selectors."""
from .serializers import AmenidadSerializer, PropiedadSerializer, TipoPropiedadSerializer
from ..models import Propiedad, Amenidad, TipoPropiedad
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
class AmenidadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo Amenidad."""
    queryset = Amenidad.objects.all()
    serializer_class = AmenidadSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]  # lectura pública, escritura autenticada
    
class PropiedadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo Propiedad."""
    queryset = Propiedad.objects.all()
    serializer_class = PropiedadSerializer
    permission_classes = [IsAuthenticatedOrReadOnly] 
    filterset_fields = {
    "operacion": ["exact"],
    "estado": ["exact"],
    "zona": ["exact"],
    "tipo_propiedad__nombre": ["iexact"],
    "precio": ["lte", "gte"],
    "recamaras": ["gte"],
    "estacionamiento": ["gte"],
    "destacada": ["exact"],
    }
    search_fields = ["nombre", "zona", "direccion"]
    ordering_fields = ["precio", "construccion_m2", "created_at"]

    @action(detail=False, methods=["get"], pagination_class=None)
    def zonas(self, request):
        """Devuelve la lista de zonas únicas de las propiedades."""
        zonas = (Propiedad.objects.filter(estado=Propiedad.Estado.DISPONIBLE).order_by("zona").values_list("zona", flat=True).distinct())
        return Response(list(zonas))

class TipoPropiedadViewSet(viewsets.ModelViewSet):
    """Vista para el modelo TipoPropiedad."""
    queryset = TipoPropiedad.objects.all()
    serializer_class = TipoPropiedadSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]  
