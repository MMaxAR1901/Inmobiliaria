import uuid
from django.db import models


class Amenidad(models.Model):
    id = models.UUIDField(default=uuid.uuid4, primary_key=True, editable=False)
    nombre = models.CharField(max_length=100, unique=True)
    descripcion = models.TextField(blank=True)

    class Meta:
        db_table = "amenidades"
        verbose_name = "amenidad"
        verbose_name_plural = "amenidades"
        ordering = ["nombre"]

    def __str__(self):
        return self.nombre
