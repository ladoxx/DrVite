#!/bin/sh
set -e

echo "=== Dr.Vite Entrypoint ==="
echo "DATABASE_URL=$DATABASE_URL"
echo "Database should be pre-built during Docker build."
echo "Starting Dr.Vite server..."
exec node server.js
