#!/bin/bash
set -e

echo "=== StockSync Local Setup ==="

# Copy env file
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example — fill in your API keys"
fi

# Start Docker services (postgres + redis + ml-engine)
docker compose -f infra/docker/docker-compose.yml up -d postgres redis
echo "Waiting for PostgreSQL..."
sleep 5

# Run migrations
bash infra/scripts/migrate.sh

# Seed demo data
bash infra/scripts/seed-db.sh

echo "=== Setup complete. Run 'npm run dev' to start all services ==="
