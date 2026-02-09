#!/bin/bash

echo "================================"
echo " DARK PORTFOLIO - Starting..."
echo "================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python is not installed!"
    echo "Please install Python from https://www.python.org/downloads/"
    exit 1
fi

echo "[1/3] Installing dependencies..."
pip3 install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies!"
    exit 1
fi

echo ""
echo "[2/3] Starting backend server..."
echo "Backend will run at: http://localhost:5000"
echo ""
echo "IMPORTANT: Keep this window open!"
echo ""
echo "[3/3] Opening browser..."
sleep 2

# Open browser based on OS
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open http://localhost:8000
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    xdg-open http://localhost:8000 2>/dev/null || sensible-browser http://localhost:8000
fi

echo ""
echo "================================"
echo " Server is running!"
echo " Backend: http://localhost:5000"
echo " Frontend: http://localhost:8000"
echo " Admin Password: admin123"
echo "================================"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start backend in background
python3 app.py &
BACKEND_PID=$!

# Start frontend server
python3 -m http.server 8000

# Clean up background process on exit
trap "kill $BACKEND_PID" EXIT
