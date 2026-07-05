# URAgent 🏠

> *Everything your property manager should be doing, actually done.*

AI-powered property management for Australian self-managing landlords.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** Supabase (`ur-agent-db`)
- **Auth:** Supabase Auth (email + password)
- **Styling:** Tailwind CSS
- **Deploy:** Vercel
- **Payments:** Stripe (coming Week 4)
- **Email:** Resend (coming Week 3)
- **AI:** Claude (coming Week 5)

## Local Development

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

1. **Clone the repo:**
   ```bash
   git clone https://github.com/kmbv810/uragent.git
   cd uragent
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then fill in your values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://knqlnfpsoubnefkcyzgu.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```
   
   Get keys from: [Supabase Dashboard → ur-agent-db → Settings → API](https://supabase.com/dashboard/project/knqlnfpsoubnefkcyzgu/settings/api)

4. **Run dev server:**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
  (auth)/
    login/         # Login page
    register/      # Register page
  (dashboard)/
    page.tsx       # Dashboard home
    properties/
      page.tsx     # Property list
      [id]/        # Property detail
    maintenance/   # Maintenance requests (Week 2)
    documents/     # Documents (Week 3)
    finances/      # Finances (Week 4)
components/
  Sidebar.tsx      # Navigation sidebar (desktop + mobile)
lib/
  supabase/
    client.ts      # Browser client
    server.ts      # Server client (for Server Components)
types/
  database.ts      # Supabase TypeScript types
middleware.ts      # Auth middleware (protect dashboard routes)
```

## 8-Week Build Schedule

| Week | Focus |
|------|-------|
| ✅ 1 | Scaffold + Auth + Properties + Vercel deploy |
| 2 | Maintenance requests |
| 3 | Documents + Resend notifications |
| 4 | Finances + Stripe billing |
| 5 | AI Assistant (Claude) |
| 6 | Tenant portal |
| 7 | Inspections + Airtasker integration |
| 8 | EOFY reporting + polish + launch |

## Deployment

### Staging

Deploys automatically to Vercel on push to `staging` branch.

- URL: https://uragent-git-staging.vercel.app (or custom)
- Supabase: ur-agent-db (production data)

### Production

Deploys from `main` branch. Never push directly to main — always go through staging first.

## Ben's Test Property

- **Address:** Unit 7, 52-54 McEvoy Street, Alexandria NSW 2015
- **Tenant:** Dawn
- **Rent:** $650/week
- **Database:** `ur-agent-db` → properties table

## Environment Variables (Vercel)

Set these in [Vercel Dashboard → Settings → Environment Variables](https://vercel.com/dashboard):

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (safe for browser) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |

---

Built by [Forge](https://github.com/kmbv810) · Part of the KMBV Empire
