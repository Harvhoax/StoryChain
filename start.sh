#!/bin/bash

echo "🚀 Starting StoryChain dApp..."
echo ""

# Check if we're in production or development
if [ "$NODE_ENV" = "production" ]; then
    echo "📦 Production mode detected"
    echo "Building and starting production server..."
    npm run build:production
    npm run start:production
else
    echo "🔧 Development mode detected"
    echo ""
    echo "Please ensure:"
    echo "1. Ganache is running on port 7545"
    echo "2. MetaMask is configured for Ganache Local network"
    echo ""
    echo "Starting development server..."
    
    # Deploy contract if Ganache is running
    echo "Deploying smart contract..."
    npm run deploy
    
    # Start frontend
    echo "Starting frontend..."
    npm run dev
fi
