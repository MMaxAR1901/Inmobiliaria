import uuid
from django.conf import settings
from django.db import models

from apps.core.models import ModeloBase


class Propiedad(ModeloBase):
    class Operacion(models.TextChoices):
        VENTA = "venta", "Venta"
        RENTA = "renta", "Renta"

    class Estado(models.TextChoices):
        DISPONIBLE = "disponible", "Disponible"
        APARTADA = "apartada", "Apartada"
        VENDIDA = "vendida", "Vendida"
        RENTADA = "rentada", "Rentada"
         
    id = models.UUIDField(default=uuid.uuid4, primary_key=True, editable=False)
    nombre = models.CharField(max_length=100)
    slug = models.SlugField(max_length=120, unique=True)
    direccion = models.CharField(max_length=200)
    zona = models.CharField(max_length=100, db_index=True)
    descripcion = models.TextField(blank=True)

    operacion = models.CharField(max_length=10, choices=Operacion.choices)
    estado = models.CharField(max_length=12, choices=Estado.choices, default=Estado.DISPONIBLE)
    tipo_propiedad = models.ForeignKey(
        "propiedades.TipoPropiedad",
        on_delete=models.PROTECT,
        related_name="propiedades",
    )
    precio = models.DecimalField(max_digits=14, decimal_places=2)

    recamaras = models.PositiveSmallIntegerField(null=True, blank=True)
    banos = models.DecimalField(max_digits=3, decimal_places=1, null=True, blank=True)
    estacionamiento = models.PositiveSmallIntegerField(null=True, blank=True)
    construccion_m2 = models.PositiveIntegerField(null=True, blank=True)
    terreno_m2 = models.PositiveIntegerField(null=True, blank=True)

    amenidades = models.ManyToManyField(
        "propiedades.Amenidad", blank=True, related_name="propiedades"
    )
    asesor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="propiedades",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    destacada = models.BooleanField(default=False)

    class Meta:
        db_table = "propiedades"
        verbose_name = "propiedad"
        verbose_name_plural = "propiedades"
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["operacion", "estado"])]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(precio__gte=0), name="propiedad_precio_no_negativo"
            ),
        ]

    def __str__(self):
        return self.nombre
