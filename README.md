# Daily Routine — Vercel + Supabase Sync

Your data lives in Supabase (Postgres) and syncs across all devices.

---

## Deploy in 5 steps

### Step 1 — Create Supabase project & table
1. Go to https://supabase.com → sign up free
2. Click **"New project"** → name it `daily-routine` → Create (wait ~1 min)
3. Go to **SQL Editor** (left sidebar) and run this SQL:

```sql
create table routines (
  user_id text primary key,
  data jsonb not null default '[]',
  updated_at timestamptz default now()
);
```

4. Go to **Project Settings → API** and copy:
   - **Project URL** (e.g. `https://xxxx.supabase.co`)
   - **anon / public key** (long string starting with `eyJ...`)

---

### Step 2 — Upload to GitHub
1. Go to https://github.com → sign up free → **New repository** → name `daily-routine`
2. Upload files keeping this structure:
   ```
   index.html
   package.json
   vercel.json
   api/data.js   ← must be inside "api" folder
   ```

---

### Step 3 — Deploy to Vercel
1. Go to https://vercel.com → **Add New Project** → import your repo
2. Before deploying, add **Environment Variables**:

   | Name               | Value                        |
   |--------------------|------------------------------|
   | SUPABASE_URL       | your Project URL from Step 1 |
   | SUPABASE_ANON_KEY  | your anon key from Step 1    |
   | APP_PASSWORD       | your chosen password         |

3. Click **Deploy** → get your URL (e.g. `https://daily-routine-xyz.vercel.app`)

---

### Step 4 — Done!
Open your URL on any device. Data syncs instantly across all of them.
