# 🚀 Deploy URAgent to Vercel

## One-time setup (5 minutes)

### Step 1: Install Vercel CLI (already installed)
```bash
vercel --version  # should show 54.x
```

### Step 2: Login to Vercel
```bash
cd ~/Desktop/Empire/uragent
vercel login
# → It'll open a browser → log in with voigtymail@yahoo.com.au
```

### Step 3: Deploy to staging
```bash
vercel --yes
# → It'll ask about the project setup:
#   Set up and deploy? Y
#   Which scope? kmbv810
#   Link to existing project? N
#   Project name: uragent
#   Directory: ./
#   Auto-detected: Next.js
```

### Step 4: Add environment variables
```bash
# Run these one by one:
vercel env add NEXT_PUBLIC_SUPABASE_URL
# → paste: https://knqlnfpsoubnefkcyzgu.supabase.co
# → select: All environments

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# → paste: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtucWxuZnBzb3VibmVma2N5emd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1Nzc0NDksImV4cCI6MjA3ODE1MzQ0OX0.x73xp5_OtHZ0vvwXtesIx9jZoOyFkUcIgwq9U62RvLs

vercel env add SUPABASE_SERVICE_ROLE_KEY
# → get from: https://supabase.com/dashboard/project/knqlnfpsoubnefkcyzgu/settings/api
# → select: Preview + Production (NOT Development - it's a secret)
```

### Step 5: Redeploy with env vars
```bash
vercel --prod  # This deploys to production
# OR
vercel        # This deploys to staging/preview
```

### Step 6: Get your URL
After deploy, Vercel shows you the URL — should be something like:
- `https://uragent.vercel.app`
- `https://uragent-git-staging-kmbv810.vercel.app`

---

## Future deploys (automatic)

Once set up, future pushes to `staging` branch auto-deploy to Vercel if you connect GitHub in the Vercel dashboard.

Manual deploy any time:
```bash
cd ~/Desktop/Empire/uragent
git add -A && git commit -m "feat: ..." && git push origin staging
vercel  # deploy preview
```

---

## Environment Variables Reference

| Variable | Where to get it |
|----------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://knqlnfpsoubnefkcyzgu.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → ur-agent-db → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → ur-agent-db → Settings → API → Service role key |

**Supabase Dashboard link:** https://supabase.com/dashboard/project/knqlnfpsoubnefkcyzgu/settings/api

---

## Supabase Auth Setup

Make sure Supabase email confirmations are configured:
1. Go to: https://supabase.com/dashboard/project/knqlnfpsoubnefkcyzgu/auth/providers
2. Enable "Email" provider
3. Set Site URL to your Vercel URL (e.g. `https://uragent.vercel.app`)
4. Add Redirect URLs: `https://uragent.vercel.app/**`

---

*Estimated time: 10 minutes for first deploy*
