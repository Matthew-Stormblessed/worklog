# Work Log

A private webapp to log everything you learned and shipped at work. Built with Next.js, Supabase, and deployed on Netlify.

---

## One-time setup

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project** (free tier)
2. Note your **Project URL** and **anon public key** (Settings → API)

### 2. Run the database migration

1. In the Supabase Dashboard, open **SQL Editor**
2. Paste and run the contents of `supabase/migrations/0001_init.sql`

### 3. Enable GitHub OAuth in Supabase

1. Supabase Dashboard → **Authentication** → **Providers** → **GitHub** → Enable
2. Copy the **Callback URL** shown (looks like `https://xxx.supabase.co/auth/v1/callback`)
3. Go to [github.com/settings/applications/new](https://github.com/settings/applications/new):
   - **Homepage URL**: your Netlify URL (e.g. `https://yourapp.netlify.app`)
   - **Authorization callback URL**: the Supabase callback URL from step 2
4. Copy the **Client ID** and generate a **Client Secret**
5. Paste both back into Supabase → Authentication → Providers → GitHub

### 4. Add your Netlify site URL to Supabase

Supabase Dashboard → **Authentication** → **URL Configuration**:
- **Site URL**: `https://yourapp.netlify.app`
- **Redirect URLs**: `https://yourapp.netlify.app/auth/callback`

### 5. Deploy to Netlify

1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Set build command: `npm run build`, publish directory: `.next`
4. Under **Environment variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon key
5. Deploy!

### 6. Local development

```bash
cp .env.local.example .env.local
# Fill in your Supabase credentials
npm run dev
```

---

## Stack

- **Framework**: Next.js 15 (App Router)
- **Database + Auth**: Supabase (Postgres + GitHub OAuth)
- **Hosting**: Netlify (free tier)
- **Search**: Postgres `tsvector` full-text search
