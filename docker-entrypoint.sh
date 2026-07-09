#!/bin/sh
set -e

echo "=== Dr.Vite Entrypoint ==="
echo "DATABASE_URL=$DATABASE_URL"

if [ ! -f /app/data/dev.db ]; then
  echo "No database found in volume. Copying pre-built database..."
  cp /app/prisma/prebuilt.db /app/data/dev.db
  echo "Database initialized."
else
  echo "Database found in volume. Keeping existing data."
fi

echo "Starting Dr.Vite server..."
exec node server.js
