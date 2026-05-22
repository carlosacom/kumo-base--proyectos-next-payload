# Proyecto Inicial Payload CMS — WordPress Headless

Ver `ARCHITECTURE.md` para documentacion completa de arquitectura, fases, estructura de directorios y convenciones.

## Skills

Este proyecto usa el skill de Payload CMS en `.claude/skills/payload/`.
Ver `.claude/skills/payload/SKILL.md` para referencia rapida.

## Comandos comunes

```bash
pnpm dev                    # Iniciar desarrollo
pnpm build                  # Build de produccion
pnpm payload migrate        # Ejecutar migraciones pendientes
pnpm generate:types         # Regenerar tipos TypeScript
pnpm generate:importmap     # Regenerar importmap
```

## Prerequisitos

- Node.js 20.9+
- PostgreSQL 16 corriendo (Docker compartido)
- pnpm

### Iniciar PostgreSQL (una sola vez, para todos los proyectos)

```bash
docker compose --profile dev up -d postgres
```

### Crear base de datos para un nuevo proyecto

```bash
./scripts/create-db.sh nombre-del-proyecto
```

### Build y deploy con Docker

```bash
docker compose build       # Construir imagen
docker compose up -d       # Levantar en produccion
docker compose exec app pnpm payload migrate   # Migrar BD
```

## Variables de entorno requeridas

| Variable       | Uso                   |
| -------------- | --------------------- |
| DATABASE_URL   | Conexion a BD         |
| PAYLOAD_SECRET | Secreto de Payload    |
