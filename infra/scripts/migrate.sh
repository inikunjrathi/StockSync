#!/bin/bash
set -e

DB_URL=${DATABASE_URL:-"postgresql://stocksync:password@localhost:5432/stocksync"}

echo "Running migrations..."
for file in apps/api/src/database/migrations/*.sql; do
  echo "  → $file"
  psql "$DB_URL" -f "$file"
done
echo "Migrations complete."
