# 🚀 One-Command Deployment to Render

## Quick Start

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy on Render
1. Go to https://render.com and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Render will auto-detect settings from `render.yaml`
5. Click **"Create Web Service"**

**That's it!** Your app will be live in ~5 minutes at:
```
https://storychain-frontend.onrender.com
```

## 🎯 Single Command Local Test

### Windows:
```bash
start.bat
```

### Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

Or directly:
```bash
npm run build:production && npm run start:production
```

## ⚠️ Important: Blockchain Functionality

The current deployment serves the **frontend only**. For full blockchain features:

### Option 1: Use Testnet (Recommended)

1. **Get Infura/Alchemy API Key**
   - Sign up at https://infura.io or https://alchemy.com
   - Create a new project
   - Copy the Sepolia RPC URL

2. **Update Configuration**
   
   Create `.env` file:
   ```env
   SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_API_KEY
   PRIVATE_KEY=YOUR_WALLET_PRIVATE_KEY
   ```

3. **Update hardhat.config.js**:
   ```javascript
   require('dotenv').config();
   
   module.exports = {
     networks: {
       sepolia: {
         url: process.env.SEPOLIA_RPC_URL,
         accounts: [process.env.PRIVATE_KEY],
         chainId: 11155111
       }
     }
   };
   ```

4. **Deploy to Sepolia**:
   ```bash
   npm run deploy -- --network sepolia
   ```

5. **Update Frontend**:
   - Copy the deployed contract address
   - Update `frontend/src/contract.json`

6. **Configure MetaMask**:
   - Add Sepolia network
   - Get test ETH from https://sepoliafaucet.com

### Option 2: Demo Mode (Current)

The app will work as a static demo:
- ✅ Beautiful UI
- ✅ All components visible
- ❌ No blockchain transactions
- ❌ No wallet connection

## 📦 What's Included

Your deployment package includes:

- ✅ **Express Server** - Serves the built React app
- ✅ **Optimized Frontend** - Production build with Vite
- ✅ **Smart Contracts** - Compiled and ready
- ✅ **Test Suite** - 42 passing tests
- ✅ **Render Config** - Auto-deployment setup

## 🔧 Build Commands

```bash
# Install all dependencies
npm run install-all

# Build for production
npm run build:production

# Start production server
npm run start:production

# Run tests
npm test

# Development mode (requires Ganache)
npm run dev
```

## 🌐 Environment Variables (Optional)

Add these in Render dashboard if using testnet:

```
SEPOLIA_RPC_URL=your_infura_url
CONTRACT_ADDRESS=deployed_contract_address
```

## 📊 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Render account created
- [ ] Web service created on Render
- [ ] Build successful
- [ ] App accessible via Render URL
- [ ] (Optional) Testnet configured
- [ ] (Optional) Contract deployed to testnet
- [ ] (Optional) MetaMask configured

## 🆘 Troubleshooting

### Build Fails
- Check Node version (18.x required)
- Verify all dependencies installed
- Check Render build logs

### App Loads but Blank
- Check browser console for errors
- Verify build completed successfully
- Check server logs in Render

### Blockchain Not Working
- Expected without testnet setup
- Follow "Option 1: Use Testnet" above

## 💡 Cost

- **Render Free Tier**: $0/month
  - 750 hours/month
  - Sleeps after 15 min inactivity
  - Perfect for demos and testing

- **Testnet**: Free
  - Sepolia ETH is free from faucets
  - No real money needed

## 🎉 Success!

Once deployed, share your app:
```
https://your-app-name.onrender.com
```

For full blockchain functionality, complete the testnet setup above.

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Infura Setup](https://docs.infura.io/)
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [MetaMask Guide](https://metamask.io/faqs/)
