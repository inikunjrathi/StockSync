#!/bin/bash
set -e

DB_URL=${DATABASE_URL:-"postgresql://stocksync:password@localhost:5432/stocksync"}

echo "Seeding demo scenario (Pune→Mumbai+Nashik)..."
psql "$DB_URL" -f apps/api/src/database/seeds/demo_scenario.sql
echo "Demo seed complete."
