from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Usuario


@admin.register(Usuario)
class UsuarioAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("Datos adicionales", {"fields": ("telefono", "fecha_nacimiento")}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Datos adicionales", {"fields": ("email", "telefono", "fecha_nacimiento")}),
    )
    list_display = ("email", "username", "telefono", "is_staff")
    search_fields = ("email", "username", "telefono")
    ordering = ("email",)
