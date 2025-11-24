# ⚡ Quick Deploy Guide

## 🎯 Single Command Deploy

### Local Test (Windows):
```bash
npm run build:production && npm run start:production
```

Then open: http://localhost:3000

### Deploy to Render:

**1. Push to GitHub:**
```bash
git init
git add .
git commit -m "Deploy StoryChain"
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

**2. On Render.com:**
- New + → Web Service
- Connect GitHub repo
- Click "Create Web Service"

**Done!** ✅

---

## 📦 What You Get

✅ **Production-ready build**
- Optimized React frontend
- Express server
- Smart contracts compiled
- 42 tests passing

✅ **Auto-deployment**
- Push to GitHub = Auto deploy
- No manual steps needed

✅ **Free hosting**
- Render free tier
- 750 hours/month
- Perfect for demos

---

## 🔧 Commands

```bash
# Build & start production
npm run build:production
npm run start:production

# Development (needs Ganache)
npm run dev

# Run tests
npm test
```

---

## 📱 Access Your App

**Local:** http://localhost:3000
**Render:** https://your-app.onrender.com

---

## ⚠️ Note

Current deployment = **Frontend only** (no blockchain)

For full blockchain:
1. Deploy contract to Sepolia testnet
2. Update contract address
3. Configure MetaMask for Sepolia

See `RENDER_DEPLOY.md` for details.

---

## ✨ Features Deployed

- Beautiful glassmorphic UI
- Story browsing interface
- Create story forms
- Voting system UI
- User profile display
- Responsive design
- Smooth animations

---

## 🆘 Need Help?

Check these files:
- `RENDER_DEPLOY.md` - Full deployment guide
- `DEPLOYMENT.md` - Detailed instructions
- `deploy-to-render.md` - Step-by-step

---

**Your dApp is ready to deploy!** 🚀
