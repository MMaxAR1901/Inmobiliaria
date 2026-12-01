"""Rutas de la versión 1 de la API: cada app registra las suyas."""

from django.urls import include, path

urlpatterns = [
    path("usuarios/", include("apps.usuarios.api.urls")),
    path("propiedades/", include("apps.propiedades.api.urls")),
    path("solicitudes/", include("apps.solicitudes.api.urls")),
]
