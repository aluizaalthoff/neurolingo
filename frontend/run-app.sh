#!/bin/bash

# Kill any existing Metro processes
killall -9 node 2>/dev/null

# Clear the port
sleep 2

# Start Metro bundler
echo "🚀 Starting Metro Bundler..."
npm start -- --port 8081 &
METRO_PID=$!

# Wait for Metro to start
sleep 10

# Run iOS
echo "📱 Launching iOS app..."
npm run ios

# Keep the Metro process running
wait $METRO_PID
