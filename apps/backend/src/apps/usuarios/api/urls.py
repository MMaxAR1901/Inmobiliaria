from django.urls import path, include
from rest_framework.routers import DefaultRouter

from ..api.views import UserViewSet
app_name = "usuarios"



router = DefaultRouter()
router.register(r"usuarios", UserViewSet, basename="user")

urlpatterns = router.urls
