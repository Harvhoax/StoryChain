# 🌟 Blockchain Story Chain

A decentralized collaborative storytelling platform where users write stories one paragraph at a time, with each contribution permanently recorded on the blockchain.

## ✨ Features

- **Collaborative Storytelling**: Create stories and let the community contribute paragraphs
- **Voting System**: Community votes determine which paragraphs get accepted
- **Reputation System**: Earn reputation points for quality contributions
- **100% Gas-Free**: Runs on local Ganache network with free fake ETH
- **Stunning UI**: Modern glassmorphic design with smooth animations

## 🚀 Prerequisites

1. **Node.js** (v16 or higher)
2. **Ganache** - Download from [https://trufflesuite.com/ganache/](https://trufflesuite.com/ganache/)
3. **MetaMask** - Browser extension from [https://metamask.io/](https://metamask.io/)

## 📦 Installation

### Step 1: Install Dependencies

```bash
npm run install-all
```

This will install dependencies for both the backend (Hardhat) and frontend (React).

### Step 2: Start Ganache

1. Open Ganache application
2. Click "Quickstart" to create a new workspace
3. Ganache will start a local blockchain at `http://127.0.0.1:8545`
4. Note: Each account comes pre-funded with 100 fake ETH (completely free!)

### Step 3: Configure MetaMask

1. Open MetaMask in your browser
2. Click the network dropdown (top center)
3. Click "Add Network" → "Add a network manually"
4. Enter the following details:
   - **Network Name**: Ganache Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 1337
   - **Currency Symbol**: ETH
5. Click "Save"

### Step 4: Import Ganache Account to MetaMask

1. In Ganache, click the key icon next to any account to reveal the private key
2. Copy the private key
3. In MetaMask, click the account icon → "Import Account"
4. Paste the private key and click "Import"
5. You should now see 100 ETH in your MetaMask wallet (fake ETH for testing)

### Step 5: Compile and Deploy Smart Contract

```bash
# Compile the contract
npm run compile

# Deploy to Ganache (make sure Ganache is running!)
npm run deploy
```

### Step 6: Start the Frontend

```bash
npm run dev
```

The dApp will open at `http://localhost:5173`

## 🎮 How to Use

1. **Connect Wallet**: Click "Connect Wallet" and approve the connection in MetaMask
2. **Create a Story**: Go to the "Create" tab, enter a title and first paragraph
3. **Browse Stories**: View all stories in the "Browse" tab
4. **Contribute**: Click on any story to read it and add your own paragraph
5. **Vote**: Vote for pending paragraphs you like (3 votes needed for acceptance)

## 💡 Why is it Free?

This dApp runs on a **local Ganache network**, which is a personal blockchain for development:

- Ganache provides **100 fake ETH** to each account automatically
- All transactions use this fake ETH for gas fees
- Since the ETH is fake and locally generated, there's **no real cost**
- Perfect for learning and demonstrating blockchain concepts without spending money

## 🎨 Design Features

- **Glassmorphism**: Semi-transparent panels with backdrop blur
- **Animated Gradient Background**: Dynamic purple-to-blue gradient
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Design**: Works on all screen sizes
- **Modern Typography**: Clean, futuristic fonts

## 🛠️ Tech Stack

- **Smart Contract**: Solidity, Hardhat, OpenZeppelin
- **Frontend**: React, Vite, Ethers.js
- **Styling**: Tailwind CSS, Custom CSS
- **Animations**: Framer Motion
- **Blockchain**: Ganache (local)

## 📝 Smart Contract Functions

- `createStory(title, firstParagraph)` - Start a new story
- `addParagraph(storyId, parentId, content)` - Contribute to a story
- `voteForParagraph(paragraphId)` - Vote for a pending paragraph
- `getStory(storyId)` - Retrieve story details
- `getPendingParagraphs(storyId)` - Get paragraphs awaiting votes

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License - feel free to use this project for learning and development.

---

**Enjoy creating collaborative stories on the blockchain! 🎉**
