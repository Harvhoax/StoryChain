# 🚀 Deployment Guide for Render

## Quick Deploy (Single Command)

### Option 1: Deploy to Render (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to https://render.com
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Render will automatically detect `render.yaml`
   - Click "Create Web Service"

3. **Environment Variables (Optional)**
   - No environment variables needed for basic deployment
   - The app will run in static mode without blockchain

### Option 2: Local Production Build

Test the production build locally:

```bash
npm run build:production
npm run start:production
```

Then open http://localhost:3000

## ⚠️ Important Notes

### Blockchain Limitations on Render

**The current setup uses Ganache (local blockchain) which won't work on Render's free tier.**

To make this fully functional on Render, you have two options:

### Option A: Use a Public Testnet (Recommended for Production)

1. **Update hardhat.config.js** to use a testnet like Sepolia:
   ```javascript
   networks: {
     sepolia: {
       url: process.env.SEPOLIA_RPC_URL,
       accounts: [process.env.PRIVATE_KEY]
     }
   }
   ```

2. **Get testnet ETH** from a faucet:
   - Sepolia: https://sepoliafaucet.com/

3. **Deploy to testnet**:
   ```bash
   npm run deploy -- --network sepolia
   ```

4. **Update MetaMask** to use Sepolia network

### Option B: Static Demo Mode

The current deployment will serve the frontend as a static site. Users can:
- View the UI
- See the design
- But won't be able to interact with blockchain features

## 📦 What Gets Deployed

- ✅ Frontend React app (built and optimized)
- ✅ Express server to serve the app
- ✅ All static assets
- ❌ Blockchain functionality (requires testnet setup)

## 🔧 Build Process

The `build:production` script does:
1. Installs root dependencies
2. Installs frontend dependencies
3. Builds the React app (creates `frontend/dist`)
4. Optimizes for production

## 🌐 After Deployment

Your app will be available at:
```
https://your-app-name.onrender.com
```

## 💡 Next Steps for Full Blockchain Functionality

1. Choose a testnet (Sepolia, Goerli, Mumbai)
2. Get an RPC URL from Infura or Alchemy
3. Deploy contract to testnet
4. Update frontend contract address
5. Configure MetaMask for the testnet

## 📝 Local Development

For local development with blockchain:
```bash
# Terminal 1: Start Ganache
ganache

# Terminal 2: Deploy contract
npm run deploy

# Terminal 3: Start frontend
npm run dev
```

## 🆘 Troubleshooting

**Build fails on Render:**
- Check Node version (should be 18.x)
- Verify all dependencies are in package.json
- Check build logs for specific errors

**App loads but no blockchain:**
- This is expected without testnet setup
- Follow "Option A" above to enable blockchain

**MetaMask not connecting:**
- Ensure you're on the correct network
- Check contract address in frontend/src/contract.json
