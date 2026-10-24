#!/bin/sh
set -e

echo "Aplicando migrations..."
npx prisma migrate deploy

if [ "${RUN_SEED:-true}" = "true" ]; then
  echo "Populando conteúdo de demonstração..."
  node dist/seed.js
fi

exec "$@"
