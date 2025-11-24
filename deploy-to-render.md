# 🚀 Deploy to Render in 3 Steps

## Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Deploy StoryChain dApp"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Step 2: Connect to Render

1. Go to https://render.com
2. Sign up or login
3. Click **"New +"** → **"Web Service"**
4. Click **"Connect GitHub"** and authorize
5. Select your repository
6. Render auto-detects settings ✅

## Step 3: Deploy

Click **"Create Web Service"**

**Done!** 🎉

Your app will be live at: `https://your-app-name.onrender.com`

---

## 🧪 Test Locally First

```bash
npm run build:production
npm run start:production
```

Open http://localhost:3000

---

## ⚡ Quick Commands

| Command | Description |
|---------|-------------|
| `npm run build:production` | Build for production |
| `npm run start:production` | Start production server |
| `npm run dev` | Development mode |
| `npm test` | Run all tests |

---

## 📝 Notes

- Free tier: App sleeps after 15 min inactivity
- First deploy takes ~5 minutes
- Subsequent deploys are faster
- Auto-deploys on git push

---

## 🔗 Useful Links

- [Render Dashboard](https://dashboard.render.com)
- [Render Docs](https://render.com/docs)
- [Your Deployments](https://dashboard.render.com/services)
