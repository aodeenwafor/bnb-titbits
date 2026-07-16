# BNB Titbits

**Small Tips. Big Bookings.** — a premium knowledge hub for short-term rental hosts.
Members pay a one-time fee for lifetime access to guides, templates, checklists,
calculators, videos, and downloadable resources.

Built with **React + TypeScript + Vite + Tailwind CSS**, with **Supabase**
(auth + database) and **Stripe** (one-time checkout) integrations.

---

## Quick start

```bash
npm install
npm run dev            # http://localhost:5173
```

The app boots in **Demo Mode** with zero configuration: it serves bundled seed
content and simulates auth + payment (data persists to `localStorage`) so every
screen — including the admin console — is fully explorable.

- Sign in with **any** email/password.
- Use **`admin@bnbtitbits.com`** to access the Admin Console.
- The "Buy Lifetime Access" flow simulates a successful payment and unlocks the app.

```bash
npm run build          # type-check + production build
npm run preview        # preview the production build
```

---

## Going live (Supabase + Stripe)

1. **Create a Supabase project**, then run the schema:
   ```bash
   supabase db push        # applies supabase/migrations/0001_init.sql
   ```
2. **Copy `.env.example` to `.env`** and fill in:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   VITE_STRIPE_PUBLISHABLE_KEY=...
   VITE_STRIPE_LIFETIME_PRICE_ID=...   # a one-time Price in Stripe
   ```
   Setting `VITE_SUPABASE_URL`/`ANON_KEY` automatically switches the app out of
   Demo Mode and onto the live backend.
3. **Deploy the Stripe edge functions** and set their secrets:
   ```bash
   supabase functions deploy create-checkout-session --no-verify-jwt
   supabase functions deploy confirm-checkout-session
   supabase functions deploy stripe-webhook --no-verify-jwt
   supabase secrets set STRIPE_SECRET_KEY=sk_live_... \
                        STRIPE_WEBHOOK_SECRET=whsec_...
   ```
   Point a Stripe webhook at the `stripe-webhook` function for
   `checkout.session.completed`. The webhook is the source of truth that grants
   `has_lifetime_access`.
4. **Make yourself an admin:** in the Supabase table editor set
   `profiles.is_admin = true` for your user.

---

## Architecture

```
src/
  components/      Reusable UI (cards, buttons, markdown, calculators, guards)
  contexts/        Auth, Theme, Toast, UserData (bookmarks/progress/downloads)
  data/            Seed content — categories, resources, videos, marketing copy
  layouts/         Marketing, Dashboard (sticky sidebar), Admin shells
  pages/           Route screens (marketing, app/*, admin/*)
  services/        Data layer — swaps Supabase <-> bundled seed transparently
  lib/             Config, types, utilities, theming
supabase/
  migrations/      SQL schema + row-level security
  functions/       Stripe Checkout edge functions
```

### Key design decisions

- **Content is data, not code.** Categories and resources live in `src/data`
  (and the `resources`/`categories` tables in production). Adding a guide,
  checklist, template, or video is a data change — the generic `ResourceCard`,
  `CategoryPage`, and `ResourcePage` render anything. The admin panel writes to a
  local overlay in Demo Mode and to Supabase in production.
- **One data layer, two backends.** Every `services/*` module works with or
  without Supabase, so the product is demoable offline and production-ready when
  credentials are supplied.
- **Secure routes.** `RequireAuth`, `RequireAccess`, and `RequireAdmin` guard the
  member area and admin console; RLS enforces the same rules server-side.
- **AI-ready.** `src/services/knowledgeBase.ts` is the (unused) seam for a future
  assistant that answers **only** from BNB Titbits content. Replace its keyword
  `retrieve()` with vector search over the same corpus — no UI changes needed.
  No AI is implemented yet, by design.

---

## Branding

- **Name:** BNB Titbits · **Tagline:** Small Tips. Big Bookings.
- **Colors:** Deep Navy, White, Warm Gold accents (see `tailwind.config.js`).
- Independent of any booking platform; the industry is referred to as
  "short-term rentals" throughout, with no third-party branding or assets.
