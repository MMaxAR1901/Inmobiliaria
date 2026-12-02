from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", include("config.api_v1")),
    path('api/v1/', include('apps.usuarios.api.urls')),
    path('api/v1/', include('apps.propiedades.api.urls')),
    path("api/v1/", include("rest_framework.urls", namespace="rest_framework")),
]
