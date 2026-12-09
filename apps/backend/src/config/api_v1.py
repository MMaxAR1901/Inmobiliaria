"""Rutas de la versión 1 de la API (/api/v1/): cada app registra las suyas."""

from django.urls import include, path

urlpatterns = [
    path("", include("apps.propiedades.api.urls")),  # /api/v1/propiedades/, amenidades/, tipos-propiedad/
    path("", include("apps.usuarios.api.urls")),  # /api/v1/usuarios/
    path("solicitudes/", include("apps.solicitudes.api.urls")),
]
