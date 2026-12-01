# @arca/backend

API del sitio Arca Inmobiliaria con Django 5.2 LTS y Django REST Framework.
Por ahora solo está la estructura: faltan modelos de negocio y endpoints.

## Estructura

```
apps/backend/
├── pyproject.toml          Dependencias (uv), pytest y ruff
└── src/
    ├── manage.py
    ├── config/
    │   ├── settings/       base, local, test, production
    │   ├── urls.py
    │   └── api_v1.py       Rutas de /api/v1/
    └── apps/
        ├── core/           Compartido: modelo base, paginación, permisos
        ├── usuarios/       Cuentas y roles
        ├── propiedades/    Propiedades, fotos y filtros
        └── solicitudes/    Solicitudes de contacto y avisos
```

Cada app de dominio tiene la misma forma:

```
<app>/
├── api/           serializers, views, urls, permissions (capa HTTP)
├── services/      escrituras y casos de uso
├── selectors/     consultas de lectura
├── models/        un archivo por modelo
├── migrations/
├── tests/
└── admin.py
```

## Reglas de la arquitectura

- Las vistas validan y responden; la lógica de negocio va en `services` y `selectors`.
- `services` y `selectors` no dependen de `request` ni de DRF.
- Para usar otra app, llama a sus `services` o `selectors`.
- `core` no importa ninguna app de dominio.
- La API es privada por defecto; lo público declara `AllowAny`.

## Primeros pasos

Requiere [uv](https://docs.astral.sh/uv/) y Docker. Desde la raíz del repo:

```bash
cp .env.example .env   # cambia la contraseña y la clave
npm run db:up
cd apps/backend
uv sync
uv run python src/manage.py migrate
uv run python src/manage.py createsuperuser
uv run python src/manage.py runserver
```

Pruebas y estilo (las pruebas necesitan la base de datos levantada):

```bash
uv run pytest
uv run ruff check .
uv run ruff format .
```

## Alcance (según la cotización)

- Inicio de sesión y 2 roles: administrador y asesor
- Alta, edición y baja de propiedades; estado (disponible, apartada, vendida o rentada)
- Carga de fotos
- Búsqueda con filtros (venta o renta, tipo, zona, precio)
- Solicitudes de contacto, aviso por correo y enlace a WhatsApp
- Enlaces a redes sociales (Facebook, Instagram)
