#!/bin/sh
set -e

echo "=== Dr.Vite Entrypoint ==="
echo "DATABASE_URL=$DATABASE_URL"

cd /app

echo "Running Prisma migrations..."
./node_modules/.bin/prisma migrate deploy --schema=/app/prisma/schema.prisma 2>&1 || {
  echo "migrate deploy failed, trying db push..."
  ./node_modules/.bin/prisma db push --schema=/app/prisma/schema.prisma 2>&1 || echo "WARNING: db push also failed"
}

echo "Starting Dr.Vite server..."
exec node server.js
