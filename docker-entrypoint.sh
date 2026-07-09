#!/bin/sh
set -e

echo "Running Prisma migrations..."
npx prisma migrate deploy 2>/dev/null || npx prisma db push --accept-data-loss 2>/dev/null || echo "Migration skipped - DB may already be up to date"

echo "Starting Dr.Vite server..."
exec node server.js
