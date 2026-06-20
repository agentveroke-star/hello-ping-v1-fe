#!/bin/bash
echo "Starting development test..."
echo "1. Checking if backend is running..."
if curl -s http://localhost:3001/api/health > /dev/null; then
    echo "✓ Backend is running on port 3001"
else
    echo "✗ Backend is not running. Please start it first:"
    echo "  cd ../backend && npm start"
    exit 1
fi

echo ""
echo "2. Checking if frontend builds..."
if npm run build > /dev/null 2>&1; then
    echo "✓ Frontend builds successfully"
else
    echo "✗ Frontend build failed"
    exit 1
fi

echo ""
echo "3. Development server would start on:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend:  http://localhost:3001"
echo "   - API Proxy: /api -> http://localhost:3001/api"
echo ""
echo "To start the development server:"
echo "  npm run dev"
echo ""
echo "To test the API directly:"
echo "  curl http://localhost:3001/api/ping"
