# CRK Advisory — LinkedIn AI Marketing Agent

AI-powered LinkedIn marketing dashboard for CRK Advisory (Global Financial Consulting).

---

## 🚀 Deploy for Free in 5 Steps

### Prerequisites (all free)
- GitHub account → github.com
- Vercel account → vercel.com
- Anthropic API key → console.anthropic.com

---

### Step 1 — Get Your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up → go to **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`)
4. You get $5 free credit on signup — enough for months of daily use

---

### Step 2 — Upload to GitHub
1. Go to https://github.com → **New repository**
2. Name it `crk-agent` → Public → **Create repository**
3. Install GitHub Desktop from https://desktop.github.com
4. Open GitHub Desktop → **Add Existing Repository** → select this folder
5. **Commit to main** → **Push origin**

---

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → **Sign up with GitHub**
2. Click **Add New Project** → import `crk-agent`
3. Framework: select **Vite**
4. Click **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your `sk-ant-...` key
5. Click **Deploy**

✅ Your app will be live at `crk-agent.vercel.app` in ~60 seconds!

---

### Step 4 — Update Deployments
Any time you change files:
1. Open GitHub Desktop
2. Commit changes → Push
3. Vercel auto-redeploys in ~30 seconds

---

## 💡 Quick Test (No Deployment)
1. Go to https://stackblitz.com → New Project → React
2. Replace `src/App.jsx` with the contents of `src/App.jsx` here
3. In `App.jsx`, temporarily replace `/api/generate` with `https://api.anthropic.com/v1/messages`
   and add your API key directly in the fetch headers for local testing only
4. ⚠️ Never publish your API key publicly — use the Vercel env variable method for production

---

## 📁 Project Structure
```
crk-agent/
├── api/
│   └── generate.js      ← Serverless function (hides your API key)
├── src/
│   ├── App.jsx          ← Main application
│   └── main.jsx         ← React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 💰 Cost Breakdown
| Service | Cost |
|---|---|
| GitHub | Free forever |
| Vercel Hosting | Free (100GB bandwidth/month) |
| Anthropic API | ~$0.003 per generation |
| **Daily use (10 generations)** | **~$0.03/day = ~$1/month** |
| **First month** | **FREE (signup credit)** |

---

## 🛠 Features
- **Post Generator** — AI-written LinkedIn posts on 12 topics (Tax, Accounting, Payroll, etc.)
- **Connection Strategy** — Personalized outreach messages for 8 target profile types
- **Lead Pipeline** — AI-generated scored leads by industry, region & source
- **Scheduler** — Weekly content calendar with AI-suggested topics per slot
- **Analytics** — Engagement metrics & activity log dashboard

---

## ⚠️ Important Note on LinkedIn Automation
LinkedIn's Terms of Service prohibit automated posting via bots. This tool generates content for you to **manually copy and post**. For scheduled posting, use approved tools like:
- **Buffer** (free tier available) — buffer.com
- **Taplio** — taplio.com (LinkedIn-focused)
- **Hootsuite** (free tier) — hootsuite.com

---

Built with React + Vite + Claude AI (Anthropic)
