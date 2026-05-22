# Arquitectura del Proyecto Inicial Payload CMS

## Proposito

Proyecto base reutilizable para construir sitios web tipo landing pages con Payload CMS,
actuando como remplazo de WordPress headless. Escalable, todo editable desde el admin,
pensado para ser duplicado y personalizado por cliente.

## Stack Tecnologico

| Componente        | Tecnologia                                    |
| ----------------- | --------------------------------------------- |
| Framework         | Next.js 16 + React 19                        |
| CMS               | Payload CMS 3.x                               |
| Editor            | Lexical (rich text)                           |
| Base de datos     | PostgreSQL 16                                  |
| Idioma admin      | Espanol (exclusivo)                           |
| Lenguaje          | TypeScript                                    |
| Paqueteria        | pnpm                                          |
| Container         | Docker + Node 24-alpine                       |
| Deploy            | Docker Compose (VPS) + Nginx Proxy Manager    |

## Estructura de Directorios

```
src/
├── access/                  # Funciones de acceso reutilizables
│   └── index.ts
├── app/
│   ├── (frontend)/          # Frontend del sitio
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── [slug]/page.tsx  # Paginas dinamicas
│   │   └── styles.css
│   └── (payload)/           # Admin Panel de Payload (generado)
├── blocks/                  # Bloques de layout para Pages
│   ├── Hero.ts
│   ├── TextWithImage.ts
│   ├── CTAWhatsApp.ts
│   ├── Features.ts
│   ├── Gallery.ts
│   └── FAQ.ts
├── access/                  # Funciones de acceso reutilizables
│   └── index.ts             # adminOnly, adminOrEditor, publicRead
├── collections/             # Colecciones de Payload
│   ├── Users.ts             # Auth + roles (admin, editor)
│   ├── Media.ts             # Upload con alt + caption
│   ├── Pages.ts             # Paginas con bloques flexibles
│   ├── Posts.ts             # Blog posts con categorias
│   ├── Categories.ts        # Categorias del blog
│   └── Redirects.ts         # Redirecciones 301/302
├── fields/                  # Campos reutilizables
│   ├── seo.ts               # Grupo SEO (metaTitle, metaDescription, ogImage)
│   └── slug.ts              # Campo slug con autogeneracion
├── globals/                 # Configuraciones globales
│   ├── SiteSettings.ts      # Configuracion general del sitio
│   ├── Header.ts            # Menu de navegacion superior editable
│   ├── Footer.ts            # Pie de pagina editable (columnas, links)
│   └── ContactInfo.ts       # Datos de contacto y redes sociales
├── hooks/                   # Hooks de Payload
│   └── slugify.ts           # Autogeneracion de slugs
├── payload-types.ts         # Tipos generados automaticamente
└── payload.config.ts        # Configuracion principal de Payload
```

## Fases del Proyecto

### Fase 1 — Infraestructura, Sitio y Contacto (COMPLETADA)

- PostgreSQL obligatorio (local y produccion)
- docker-compose.yml con PostgreSQL 16 compartido (un contenedor para todos los proyectos)
- Global: SiteSettings (siteName, description, logo, favicon)
- Global: ContactInfo (phone, whatsapp, email, redes sociales)
- Coleccion: Media (caption agregado)
- Coleccion: Pages con bloques flexibles
- Campos reutilizables: seo.ts, slug.ts
- Hook: slugify.ts
- Bloques: Hero, Texto+Imagen, CTA-WhatsApp, Features, Galeria, FAQ

### Fase 2 — Blog (COMPLETADA)

- Coleccion: Posts (sin tags, solo categorias)
- Coleccion: Categories
- Access control: lectura publica en colecciones de contenido

### Fase 3 — Navegacion, CTAs y UX (COMPLETADA)

- Global: Header (navLinks editables + CTA WhatsApp, precargados: Inicio, Servicios, Contacto)
- Global: Footer (columnas con enlaces editables, copyright, toggle redes sociales)
- Coleccion: Redirects (from, to, type 301/302)
- Roles en Users: admin (acceso total) y editor (contenido)
- Access control: adminOnly para configuracion, adminOrEditor para contenido, publicRead para frontend

### Fase 4 — E-commerce (COMPLETADA - solo documentacion)

- `ECOMMERCE.md` con documentacion completa de colecciones (Products, Orders, Customers)
- Integracion con Stripe documentada (webhooks, checkout flow)
- Sin dependencias en el codigo base — se activa agregando colecciones al config
- Todo editable desde admin

## Convenciones de Codigo

### Label de colecciones y campos
- Todos los labels en espanol
- Usar objetos con clave `es` para labels traducibles donde sea necesario
- Placeholders descriptivos en espanol

### Bloques
- Cada bloque en `src/blocks/` exporta:
  - `blockConfig`: configuracion del bloque para Payload
  - `Component` (opcional): componente React para renderizar en frontend
- Nombres en PascalCase: `Hero.ts`, `TextWithImage.ts`

### Hooks
- Funciones puras exportadas desde `src/hooks/`
- Nombres descriptivos: `generateSlug`, `syncWhatsApp`

### Campos reutilizables
- En `src/fields/`, exportan definiciones de campo completas
- El campo slug acepta `fieldToUse` como parametro para elegir que campo usar como base

### Access Control
- Las funciones de acceso estan en `src/access/index.ts`
- `adminOnly`: solo administradores
- `adminOrEditor`: administradores y editores
- `publicRead`: lectura publica, escritura solo autenticados

## Docker

### Estructura

| Archivo | Proposito |
|---|---|
| `Dockerfile` | Multi-stage build con Node 24-alpine |
| `.dockerignore` | Excluye node_modules, .env, .next local, etc. |
| `docker-compose.yml` | Servicio `app` (produccion) + `postgres` (dev) |

### Desarrollo local

```bash
# Levantar PostgreSQL (necesario solo una vez)
docker compose --profile dev up -d postgres

# Crear base de datos para el proyecto
./scripts/create-db.sh nombre-proyecto

# Iniciar servidor de desarrollo
pnpm dev
```

### Deploy en VPS

```bash
# 1. Clonar proyecto en el servidor
git clone <repo> /opt/mi-proyecto
cd /opt/mi-proyecto

# 2. Configurar variables de entorno
export DATABASE_URL=postgresql://user:pass@host-externo:5432/mi-bd
export PAYLOAD_SECRET=string_segura

# 3. Construir y levantar
docker compose up -d

# 4. Ejecutar migraciones
docker compose exec app pnpm payload migrate

# 5. Ver logs
docker compose logs -f
```

La app queda escuchando en `0.0.0.0:3000`. El VPS debe tener PostgreSQL
accesible (Neon, Supabase, AWS RDS o servidor propio).

**Nota:** El servicio `postgres` del `docker-compose.yml` tiene perfil `dev`,
por lo que en produccion no se levanta. Solo se ejecuta cuando se usa
`docker compose --profile dev up -d`.

## Configuracion de BD

PostgreSQL es obligatorio tanto en desarrollo como en produccion.

### Desarrollo local — PostgreSQL compartido

Se usa **un solo contenedor Docker** para todos los proyectos. Cada proyecto
tiene su propia base de datos y usuario.

#### 1. Levantar PostgreSQL (UNICA VEZ)

```bash
docker compose --profile dev up -d postgres
```

Esto inicia el contenedor `wordpress-headless-postgres` en `localhost:5432`.

#### 2. Crear base de datos para un nuevo proyecto

```bash
./scripts/create-db.sh nombre-del-proyecto
```

#### 3. Configurar el proyecto

```bash
# .env del proyecto
DATABASE_URL=postgresql://cliente_landing:aB3xK9mP2w@localhost:5432/cliente_landing
PAYLOAD_SECRET=string_segura_123
```

#### 4. Migrar y desarrollar

```bash
pnpm payload migrate
pnpm dev
```

### Produccion (VPS)

PostgreSQL corre en el mismo VPS pero en **otro Docker Compose independiente**
(no en el mismo `docker-compose.yml` del proyecto).

```yaml
# docker-compose.yml aparte, compartido para todos los proyectos
services:
  postgres:
    image: postgres:16-alpine
    container_name: vps-postgres
    restart: always
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ...
      POSTGRES_DB: postgres

volumes:
  pgdata:
```

El proyecto se conecta via `localhost:5432` (mismo host):

```bash
DATABASE_URL=postgresql://postgres:password@localhost:5432/nombre_bd
PAYLOAD_SECRET=...
```

Migraciones:

```bash
docker compose exec app pnpm payload migrate
```

## Migraciones

Payload usa migraciones automaticas. Flujo de trabajo:

1. Haces cambios en colecciones/globals
2. Ejecutas `pnpm payload migrate` para generar archivos de migracion
3. Los archivos se versionan en `src/migrations/`
4. En produccion, `pnpm payload migrate` aplica las pendientes

## Variables de Entorno

| Variable        | Descripcion                              | Ejemplo                                              |
| --------------- | ---------------------------------------- | ---------------------------------------------------- |
| DATABASE_URL    | URL de conexion a la BD                  | `postgresql://user:pass@localhost:5432/mydb`         |
| PAYLOAD_SECRET  | Secreto para encriptacion/hashing        | `string-segura-y-compleja`                           |
| NEXT_PUBLIC_URL | URL publica del sitio (frontend)         | `https://misitio.com`                                |
| PAYLOAD_PUBLIC_DEFAULT_LOCALE | Idioma por defecto             | `es`                                                 |
