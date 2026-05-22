#!/usr/bin/env bash
set -euo pipefail

# Crea una base de datos y usuario en el PostgreSQL compartido.
# Ejecutar UNA SOLA VEZ por cada nuevo proyecto.
#
# Uso:
#   ./scripts/create-db.sh nombre_proyecto
#
# Ejemplo:
#   ./scripts/create-db.sh cliente-landing
#
# Al finalizar imprime la DATABASE_URL que debes copiar en el .env del proyecto.

if [ $# -ne 1 ]; then
  echo "Uso: $0 nombre_proyecto"
  echo "Ej:  $0 cliente-landing"
  exit 1
fi

PROJECT="$1"
DB_NAME="${PROJECT//-/_}"
DB_USER="${PROJECT//-/_}"
DB_PASS=$(openssl rand -base64 18 | tr -dc 'a-zA-Z0-9' | head -c 16)

echo "Creando base de datos y usuario para: $PROJECT"
echo ""

docker exec -i wordpress-headless-postgres psql -U postgres <<SQL
CREATE DATABASE ${DB_NAME};
CREATE USER ${DB_USER} WITH PASSWORD '${DB_PASS}';
GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};

\c ${DB_NAME}
-- Grant schema permissions (needed for PostgreSQL 15+)
GRANT ALL ON SCHEMA public TO ${DB_USER};
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ${DB_USER};
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ${DB_USER};
ALTER SCHEMA public OWNER TO ${DB_USER};
SQL

echo ""
echo "=== DATABASE_URL para .env ==="
echo "DATABASE_URL=postgresql://${DB_USER}:${DB_PASS}@localhost:5432/${DB_NAME}"
echo "=============================="
