#!/bin/bash

# Start MongoDB with custom data directory for Restaurant project
# This keeps the database data within the project folder

PROJECT_DIR="/Users/pavanikurra/Desktop/Restaurant"
DATA_DIR="$PROJECT_DIR/data/mongo"
LOG_FILE="$PROJECT_DIR/data/mongodb.log"

# Create data directory if it doesn't exist
mkdir -p "$DATA_DIR"

echo "Starting MongoDB..."
echo "Data directory: $DATA_DIR"
echo "Log file: $LOG_FILE"
echo ""

# Start MongoDB with custom data path
mongod --dbpath "$DATA_DIR" \
       --logpath "$LOG_FILE" \
       --port 27017 \
       --bind_ip 127.0.0.1

# Note: Press Ctrl+C to stop MongoDB
