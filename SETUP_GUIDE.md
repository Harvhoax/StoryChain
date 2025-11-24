# 🚀 Complete Setup Guide - Blockchain Story Chain

This guide will walk you through setting up the entire dApp from scratch. Follow each step carefully!

## 📋 Prerequisites

Before you begin, make sure you have:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **Ganache** - [Download here](https://trufflesuite.com/ganache/)
3. **MetaMask** browser extension - [Install here](https://metamask.io/)

## 🎯 Step-by-Step Setup

### Step 1: Install Project Dependencies

Open your terminal in the project root directory and run:

```bash
npm install
```

Then install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

Or use the convenience script:

```bash
npm run install-all
```

### Step 2: Start Ganache

1. **Open Ganache application**
2. Click **"Quickstart"** to create a new Ethereum workspace
3. Ganache will start a local blockchain at `http://127.0.0.1:8545`
4. You'll see 10 accounts, each with **100 ETH** (fake, for testing)

**Important Notes:**
- Keep Ganache running while using the dApp
- Each account has a private key (click the key icon to reveal it)
- The Chain ID is **1337**

### Step 3: Configure MetaMask

#### Add Ganache Network to MetaMask:

1. Open MetaMask in your browser
2. Click the **network dropdown** at the top center
3. Click **"Add Network"** → **"Add a network manually"**
4. Enter these details:

   ```
   Network Name: Ganache Local
   RPC URL: http://127.0.0.1:8545
   Chain ID: 1337
   Currency Symbol: ETH
   ```

5. Click **"Save"**
6. Switch to the "Ganache Local" network

#### Import a Ganache Account:

1. In Ganache, click the **key icon** 🔑 next to any account
2. **Copy the private key**
3. In MetaMask:
   - Click your account icon (top right)
   - Select **"Import Account"**
   - Paste the private key
   - Click **"Import"**
4. You should now see **100 ETH** in your MetaMask wallet!

**Security Note:** These are test accounts for local development only. Never use these private keys on mainnet!

### Step 4: Compile the Smart Contract

Back in your terminal (in the project root):

```bash
npm run compile
```

This will compile the `StoryChain.sol` contract. You should see output indicating successful compilation.

### Step 5: Deploy the Smart Contract

**Make sure Ganache is running!** Then deploy:

```bash
npm run deploy
```

You should see:
```
Deploying StoryChain contract to local Ganache...
StoryChain deployed to: 0x...
Contract ABI and address saved to frontend/src/contract.json
```

The contract address and ABI are automatically saved for the frontend to use.

### Step 6: Start the Frontend

```bash
npm run dev
```

Or if you're in the root directory:

```bash
cd frontend
npm run dev
```

The dApp will open at **http://localhost:5173**

### Step 7: Connect and Use the dApp

1. **Open http://localhost:5173** in your browser
2. Click **"Connect Wallet"** in the top right
3. MetaMask will pop up - click **"Connect"**
4. You're ready to go! 🎉

## 🎮 Using the dApp

### Create a Story

1. Click the **"✨ Create Story"** tab
2. Enter a title and first paragraph
3. Click **"🚀 Create Story"**
4. MetaMask will ask you to confirm the transaction
5. Click **"Confirm"** (no real cost - it's free!)
6. Wait a moment for the transaction to complete

### Browse Stories

1. Click the **"📚 Browse Stories"** tab
2. Click on any story card to read it
3. View all accepted paragraphs in chronological order

### Contribute to a Story

1. Open any story
2. Scroll to the bottom
3. Write your paragraph in the text area
4. Click **"📝 Submit Paragraph"**
5. Your paragraph will appear in the "Pending" section

### Vote for Paragraphs

1. In any story, look for the **"🗳️ Pending Paragraphs"** section
2. Read the pending paragraphs
3. Click **"👍 Vote"** on paragraphs you like
4. When a paragraph gets **3 votes**, it's automatically accepted!

### Earn Reputation

- **+5 points** for creating a story
- **+3 points** when your paragraph gets accepted
- View your reputation in your profile card

## 🔧 Troubleshooting

### "Please connect to Ganache Local network"

- Make sure you've added the Ganache network to MetaMask
- Ensure you're switched to the "Ganache Local" network
- Check that the Chain ID is 1337

### "Transaction failed" or "Insufficient funds"

- Make sure Ganache is running
- Verify you imported an account with 100 ETH
- Try refreshing the page and reconnecting

### Contract not deployed / "Cannot read properties of undefined"

- Make sure you ran `npm run deploy` successfully
- Check that `frontend/src/contract.json` exists and has a valid address
- Redeploy if necessary: `npm run deploy`

### MetaMask shows wrong balance

- Make sure you're on the Ganache Local network
- Try switching networks back and forth
- Restart Ganache if needed (you'll need to redeploy)

### Frontend won't start

- Make sure you ran `npm install` in the frontend directory
- Check that all dependencies installed correctly
- Try deleting `node_modules` and running `npm install` again

## 🎨 Features Overview

### Glassmorphic UI
- Semi-transparent panels with backdrop blur
- Smooth hover animations
- Glowing buttons with color gradients

### Animated Background
- Dynamic purple-to-blue gradient
- Continuously shifting animation

### Smooth Transitions
- Page transitions with Framer Motion
- Staggered card animations
- Hover effects on all interactive elements

### Voting System
- Community-driven content curation
- 3 votes needed for paragraph acceptance
- Real-time vote counting

### Reputation System
- Earn points for quality contributions
- Visible in your profile
- Stored permanently on the blockchain

## 💡 Why is it Free?

This dApp is **100% free** because:

1. **Local Blockchain**: Ganache runs on your computer
2. **Fake ETH**: Each account gets 100 fake ETH automatically
3. **No Real Costs**: Transactions use fake ETH, not real money
4. **Perfect for Learning**: Experiment without financial risk

## 🔄 Restarting Everything

If you need to start fresh:

1. **Stop the frontend** (Ctrl+C in terminal)
2. **Restart Ganache** (close and reopen)
3. **Redeploy the contract**: `npm run deploy`
4. **Restart the frontend**: `npm run dev`
5. **Reconnect MetaMask** to the dApp

Note: Restarting Ganache will reset all data!

## 📚 Tech Stack

- **Smart Contract**: Solidity 0.8.20
- **Development**: Hardhat
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Framer Motion
- **Blockchain Interaction**: Ethers.js v6
- **Local Blockchain**: Ganache

## 🤝 Need Help?

If you encounter any issues:

1. Check the troubleshooting section above
2. Make sure all prerequisites are installed
3. Verify Ganache is running
4. Check browser console for errors (F12)
5. Review the terminal output for error messages

---

**Enjoy creating collaborative stories on the blockchain! 🎉📖**
