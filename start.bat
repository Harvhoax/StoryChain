@echo off
echo 🚀 Starting StoryChain dApp...
echo.

if "%NODE_ENV%"=="production" (
    echo 📦 Production mode detected
    echo Building and starting production server...
    call npm run build:production
    call npm run start:production
) else (
    echo 🔧 Development mode detected
    echo.
    echo Please ensure:
    echo 1. Ganache is running on port 7545
    echo 2. MetaMask is configured for Ganache Local network
    echo.
    echo Starting development server...
    
    echo Deploying smart contract...
    call npm run deploy
    
    echo Starting frontend...
    call npm run dev
)
