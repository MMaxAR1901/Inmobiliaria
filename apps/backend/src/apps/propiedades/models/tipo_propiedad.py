import uuid
from django.db import models


class TipoPropiedad(models.Model):
    id = models.UUIDField(default=uuid.uuid4, primary_key=True, editable=False)
    nombre = models.CharField(max_length=100, unique=True)
    descripcion = models.TextField(blank=True)

    class Meta:
        db_table = "tipos_propiedades"
        verbose_name = "tipo de propiedad"
        verbose_name_plural = "tipos de propiedad"
        ordering = ["nombre"]

    def __str__(self):
        return self.nombre
