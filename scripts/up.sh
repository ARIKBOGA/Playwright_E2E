#!/usr/bin/env bash
set -euo pipefail

echo "Starting dependencies using docker-compose..."
docker-compose up -d --build

# Wait for MySQL to be ready
./scripts/wait-for.sh mysql 3306 60

# Wait for Kafka (port 9092)
./scripts/wait-for.sh localhost 9092 60

echo "All services are up."
