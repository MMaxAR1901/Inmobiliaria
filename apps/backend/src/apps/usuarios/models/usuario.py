from django.contrib.auth.models import AbstractUser


class Usuario(AbstractUser):
    class Meta(AbstractUser.Meta):
        db_table = "usuarios"
