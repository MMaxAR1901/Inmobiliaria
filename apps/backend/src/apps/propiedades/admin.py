from django.contrib import admin

from .models import Amenidad, Propiedad, TipoPropiedad


@admin.register(TipoPropiedad)
class TipoPropiedadAdmin(admin.ModelAdmin):
    search_fields = ("nombre",)


@admin.register(Amenidad)
class AmenidadAdmin(admin.ModelAdmin):
    search_fields = ("nombre",)


@admin.register(Propiedad)
class PropiedadAdmin(admin.ModelAdmin):
    list_display = (
        "nombre",
        "operacion",
        "tipo_propiedad",
        "zona",
        "precio",
        "estado",
        "destacada",
    )
    list_filter = ("operacion", "estado", "tipo_propiedad", "zona", "destacada")
    search_fields = ("nombre", "direccion", "zona")
    prepopulated_fields = {"slug": ("nombre",)}
    autocomplete_fields = ("tipo_propiedad", "asesor")
    filter_horizontal = ("amenidades",)
    list_select_related = ("tipo_propiedad",)
