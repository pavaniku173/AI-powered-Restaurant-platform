#!/bin/bash

# Complete startup script for Restaurant Application
# Starts MongoDB, Backend, and Frontend in separate terminal windows (macOS)

PROJECT_DIR="/Users/pavanikurra/Desktop/Restaurant"
cd "$PROJECT_DIR"

echo "🚀 Starting Restaurant Application..."
echo ""

# Check if MongoDB is already running
if lsof -Pi :27017 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "✅ MongoDB is already running on port 27017"
else
    echo "📦 Starting MongoDB..."
    osascript -e "tell application \"Terminal\" to do script \"cd '$PROJECT_DIR' && ./start-mongodb.sh\""
    sleep 3
fi

# Start Backend
echo "☕ Starting Spring Boot Backend..."
osascript -e "tell application \"Terminal\" to do script \"cd '$PROJECT_DIR/backend' && mvn spring-boot:run\""
sleep 5

# Start Frontend
echo "🎨 Starting Angular Frontend..."
osascript -e "tell application \"Terminal\" to do script \"cd '$PROJECT_DIR/frontend' && npm start\""

echo ""
echo "✨ All services starting..."
echo ""
echo "📍 Services will be available at:"
echo "   - Frontend: http://localhost:4200"
echo "   - Backend:  http://localhost:8080"
echo "   - MongoDB:  mongodb://localhost:27017"
echo ""
echo "⏳ Wait 30-60 seconds for all services to start"
echo ""
echo "🛑 To stop: Close each terminal window or press Ctrl+C in each"
