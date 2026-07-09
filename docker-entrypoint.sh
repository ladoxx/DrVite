#!/bin/sh
set -e

echo "=== Dr.Vite Entrypoint ==="
echo "DATABASE_URL=$DATABASE_URL"
echo "Working directory: $(pwd)"
echo "Checking Prisma schema..."
ls -la /app/prisma/schema.prisma 2>/dev/null || echo "WARNING: schema.prisma not found!"

echo "Running Prisma migrations..."
npx prisma migrate deploy --schema=/app/prisma/schema.prisma || {
  echo "migrate deploy failed (exit $?), trying db push..."
  npx prisma db push --schema=/app/prisma/schema.prisma || echo "WARNING: db push also failed"
}

echo "Starting Dr.Vite server..."
exec node server.js
