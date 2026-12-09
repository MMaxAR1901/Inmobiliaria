"""Validación y representación de datos."""
from rest_framework import serializers

from ..models.amenidad import Amenidad
from ..models.propiedad import Propiedad
from ..models.tipo_propiedad import TipoPropiedad

class AmenidadSerializer(serializers.ModelSerializer):
    """Serializador para el modelo Amenidad."""

    class Meta:
        model = Amenidad
        fields = "__all__"
    
    def create(self, validated_data):
        """Crea una nueva instancia de Amenidad."""
        if not validated_data.get("nombre"):
            raise serializers.ValidationError({"nombre": "Este campo es obligatorio."})
        return Amenidad.objects.create(**validated_data)
    
    def update(self, instance, validated_data):
        """Actualiza una instancia existente de Amenidad."""
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance
    
class PropiedadSerializer(serializers.ModelSerializer):
    """Serializador para el modelo Propiedad."""
    tipo_propiedad_nombre = serializers.CharField(source="tipo_propiedad.nombre", read_only=True)
    class Meta:
        model = Propiedad
        fields = [
    "id", "nombre", "slug", "direccion", "zona", "descripcion",
    "operacion", "estado", "tipo_propiedad", "tipo_propiedad_nombre",
    "precio", "recamaras", "banos", "estacionamiento",
    "construccion_m2", "terreno_m2", "destacada","amenidades", "asesor", "created_at", "updated_at"
    ]
    
    def create(self, validated_data):
        """Crea una nueva instancia de Propiedad."""
        if not validated_data.get("nombre"):
            raise serializers.ValidationError({"nombre": "Este campo es obligatorio."})
        return Propiedad.objects.create(**validated_data)
    
    def update(self, instance, validated_data):
        """Actualiza una instancia existente de Propiedad."""
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance

class TipoPropiedadSerializer(serializers.ModelSerializer):
    """Serializador para el modelo TipoPropiedad."""

    class Meta:
        model = TipoPropiedad
        fields = "__all__"
    
    def create(self, validated_data):
        """Crea una nueva instancia de TipoPropiedad."""
        if not validated_data.get("nombre"):
            raise serializers.ValidationError({"nombre": "Este campo es obligatorio."})
        return TipoPropiedad.objects.create(**validated_data)
    
    def update(self, instance, validated_data):
        """Actualiza una instancia existente de TipoPropiedad."""
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance