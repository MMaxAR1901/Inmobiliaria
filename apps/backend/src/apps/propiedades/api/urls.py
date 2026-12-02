from django.urls import path, include
from rest_framework.routers import DefaultRouter
from ..api.views import AmenidadViewSet, PropiedadViewSet, TipoPropiedadViewSet

app_name = "propiedades"

router = DefaultRouter()
router.register(r"amenidades", AmenidadViewSet)
router.register(r"propiedades", PropiedadViewSet)
router.register(r"tipos-propiedad", TipoPropiedadViewSet)

urlpatterns = router.urls

