# Arca Inmobiliaria

Sitio web inmobiliario con panel de administrador. Monorepo con npm workspaces.

```
arca-inmobiliaria/
├── apps/
│   ├── frontend/        Next.js + React + TypeScript + Tailwind CSS (sitio público)
│   └── backend/         API con Django REST Framework (estructura inicial)
├── diseno/              Archivos del diseño (canvas de Claude) usados como referencia
├── docker-compose.yml   PostgreSQL en contenedor
└── .env.example         Variables de la base de datos
```

## Requisitos

- Node.js 20 o superior
- Python 3.14 y uv (para el backend)
- Docker (para la base de datos)

## Primeros pasos

```bash
npm install          # instala las dependencias de todos los paquetes
npm run dev          # levanta el frontend en http://localhost:3000
```

Base de datos (cuando se inicie el backend):

```bash
cp .env.example .env # cambia la contraseña
npm run db:up        # levanta PostgreSQL
npm run db:down      # la detiene
```

## Frontend

| Ruta | Página |
| --- | --- |
| `/` | Inicio: portada con pantalla de carga, Nosotros, propiedades destacadas en zig zag y agenda por WhatsApp |
| `/comprar` | Catálogo con filtros (operación, tipo, recámaras, zona, precio, estacionamiento) y orden |
| `/propiedades/:slug` | Ficha de la propiedad con galería, amenidades, ubicación y reserva de visita por WhatsApp |

- Colores y tipografías del diseño: `apps/frontend/src/index.css` (bloque `@theme`).
- Datos de ejemplo: `apps/frontend/src/data/propiedades.js` (se reemplazan por la API).
- Número de WhatsApp, dirección y redes sociales: `apps/frontend/src/config.js`.

## Pendiente

- Backend: autenticación y roles (administrador, asesor), propiedades, fotos, solicitudes y aviso por correo.
- Panel de administración (resumen, calendario de visitas, propiedades).
- Fotos reales, logotipo y textos del cliente.
