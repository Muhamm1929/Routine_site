# Daily Routine — Vercel + KV Sync

Your data now lives in the cloud and syncs across phone, tablet, and PC.

---

## Deploy in 5 steps

### Step 1 — Upload to GitHub
1. Go to https://github.com → sign up (free)
2. Click **"New repository"** → name it `daily-routine` → **Create**
3. Click **"uploading an existing file"**
4. Drag in all 3 files: `index.html`, `api/data.js`, `package.json`, `vercel.json`
   - For `api/data.js` you need to create the `api/` folder first: click "Create new file", type `api/data.js` and paste the contents
5. Click **Commit changes**

### Step 2 — Deploy to Vercel
1. Go to https://vercel.com → sign up with GitHub
2. Click **"Add New Project"** → import your `daily-routine` repo
3. Click **Deploy** (no settings to change)
4. Wait ~30 seconds → you get a URL like `https://daily-routine-xyz.vercel.app`

### Step 3 — Add the database (Vercel KV)
1. In your Vercel project dashboard, click **"Storage"** tab
2. Click **"Create Database"** → choose **KV** → name it `routine-kv` → **Create**
3. Click **"Connect to Project"** → select your project → **Connect**
4. Vercel automatically adds the KV environment variables — no extra config needed!

### Step 4 — Set your password (optional but recommended)
1. In Vercel dashboard → your project → **Settings** → **Environment Variables**
2. Add variable:
   - **Name:** `APP_PASSWORD`
   - **Value:** your chosen password (e.g. `mysecret123`)
3. Click **Save** → then go to **Deployments** → **Redeploy**

> If you skip this step, the default password stays as `1234`

### Step 5 — Open on your phone
- Visit your Vercel URL on any device
- Enter your password
- Data syncs instantly across all devices! 📱💻

---

## How sync works
- Every change (add task, check task, rename, etc.) auto-saves to the cloud within 1 second
- The sync indicator in the top-right shows: **Syncing…** → **Synced** or **Offline**
- Checkmarks reset every day automatically
- Open the same URL on any device — your data is always there

## Project structure
```
daily-routine/
├── index.html       ← Full app UI
├── api/
│   └── data.js      ← Backend API (GET + POST routines)
├── package.json     ← Dependencies
└── vercel.json      ← Routing config
```
