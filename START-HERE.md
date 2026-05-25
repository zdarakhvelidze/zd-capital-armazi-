# How to open your website

## There is no public link yet

The site is **on your computer only** until you run it locally or deploy it.

| Where | Link | When |
|-------|------|------|
| **Your PC (local)** | http://localhost:3000 | After you run `npm run dev` |
| **Free online** | https://YOUR-NAME.vercel.app | After you deploy to Vercel |
| **armazi.com** | https://armazi.com | After deploy + you buy/connect the domain |

---

## Option 1 — Open on your PC (fastest)

### Step 1 — Install Node.js

Download and install: https://nodejs.org/ (LTS version)

### Step 2 — Run these commands in PowerShell

```powershell
cd "c:\Users\zurad\OneDrive\Desktop\Grad\AI Orchestrator\System Creation\equity-research"
copy .env.example .env
npm install
npx prisma db push
npm run dev
```

### Step 3 — Open in browser

**http://localhost:3000**

### Demo reports (already built in)

- http://localhost:3000/research/cme-cme-group — **CME Group**
- http://localhost:3000/research/bros-dutch-bros — **Dutch Bros**

---

## Option 2 — Free link on the internet (Vercel)

Follow **DEPLOY-FREE.md** in this folder. You will get a URL like:

**https://zd-capital-armazi.vercel.app**

---

## Project folder

```
c:\Users\zurad\OneDrive\Desktop\Grad\AI Orchestrator\System Creation\equity-research
```
