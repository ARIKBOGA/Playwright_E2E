#!/usr/bin/env bash
set -euo pipefail

HOST=${1:-localhost}
PORT=${2:-80}
TIMEOUT=${3:-30}

echo "Waiting for $HOST:$PORT up to $TIMEOUT seconds..."
for i in $(seq 1 $TIMEOUT); do
  if nc -z $HOST $PORT; then
    echo "$HOST:$PORT is up"
    exit 0
  fi
  sleep 1
done

echo "Timed out waiting for $HOST:$PORT"
exit 1
