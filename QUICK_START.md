# ⚡ Quick Start Guide

Get up and running in 5 minutes!

## 🎯 Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js installed (v16+)
- [ ] Ganache downloaded and installed
- [ ] MetaMask browser extension installed

## 🚀 5-Minute Setup

### 1️⃣ Install Dependencies (2 minutes)

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

Or use the shortcut:
```bash
npm run install-all
```

### 2️⃣ Start Ganache (30 seconds)

1. Open Ganache
2. Click "Quickstart"
3. Leave it running!

### 3️⃣ Configure MetaMask (1 minute)

**Add Network:**
- Network Name: `Ganache Local`
- RPC URL: `http://127.0.0.1:8545`
- Chain ID: `1337`
- Currency: `ETH`

**Import Account:**
1. In Ganache, click the key icon 🔑 on any account
2. Copy the private key
3. In MetaMask: Import Account → Paste key
4. You now have 100 ETH!

### 4️⃣ Deploy Contract (30 seconds)

```bash
npm run compile
npm run deploy
```

### 5️⃣ Start the dApp (30 seconds)

```bash
npm run dev
```

Open http://localhost:5173

### 6️⃣ Connect & Create! (30 seconds)

1. Click "Connect Wallet"
2. Approve in MetaMask
3. Start creating stories!

## 🎉 You're Done!

The entire setup is **100% FREE** - no real money needed!

---

## 📚 Need More Help?

- **Detailed Setup**: See `SETUP_GUIDE.md`
- **MetaMask Help**: See `GANACHE_METAMASK_GUIDE.md`
- **Project Info**: See `README.md`

## 🔧 Common Issues

**"Cannot connect to wallet"**
→ Make sure MetaMask is on "Ganache Local" network

**"Transaction failed"**
→ Make sure Ganache is running

**"Contract not found"**
→ Run `npm run deploy` again

---

**Happy storytelling! 📖✨**
