# Pixel Crew Labs · Restaurant Starter

A clean, fast restaurant site you can ship in a weekend — Next.js 16, Tailwind 4, Supabase. Bilingual menu, online reservations, hours with holiday closures, and content editable from the Pixel Crew client portal.

This is the official starter for the **Restaurant** playbook in the [Pixel Crew Labs](https://pixelcrewlabs.com) portal.

## What you get

- Hero + about section on the homepage, editable from the Pixel Crew client portal
- `/menu` with categories + items, English/Spanish toggle, dietary tags, item photos
- `/reservations` form that writes directly to Supabase + sends a confirmation email
- `/hours` with regular weekly schedule + holiday closures
- `/about` driven by `site_content` keys
- Mobile-first, sub-1.5s loads, real metadata + OG-friendly
- Brand tokens centralized in `globals.css` — change a few colors, retheme the whole site
- Public-facing reads use the anon key; reservations write through a server action

## Setup (~10 minutes)

### 1. Use this template

Click **Use this template** → **Create a new repository** on GitHub. Or:

```bash
gh repo create your-name/<client-slug> --template seanc2c/pixel-crew-restaurant-starter --private
```

### 2. Install

```bash
git clone <your-new-repo-url>
cd <repo>
pnpm install
cp .env.example .env.local
```

### 3. Spin up Supabase

1. Create a fresh project at [supabase.com](https://supabase.com)
2. **Settings → API**: copy the URL + anon key + service-role key into `.env.local`
3. **SQL Editor**: paste in `supabase/migrations/0001_restaurant.sql` and run it
4. (Optional) seed your menu directly through the Pixel Crew client portal — or insert rows by hand

### 4. (Optional) Reservation emails

Free [SendGrid](https://sendgrid.com) key + a verified sender. Add to `.env.local`:

```
SENDGRID_API_KEY=SG....
SENDGRID_FROM_EMAIL=hello@yourdomain.com
NEXT_PUBLIC_SITE_NAME=Your Restaurant
```

If these aren't set, reservations still save — they just don't send a confirmation email.

### 5. Run

```bash
pnpm dev
```

Visit [localhost:3000](http://localhost:3000). Hit `/menu`, `/reservations`, `/hours`. Insert a row into `menu_categories` then `menu_items` — refresh — your menu shows up.

### 6. Ship

Push to GitHub. Connect the repo to Vercel. Add the same env vars. Done.

## File map

```
src/
├── app/
│   ├── page.tsx                # Hero + about preview
│   ├── menu/page.tsx           # Menu (server) + MenuView (client)
│   ├── reservations/           # Form + server action
│   ├── hours/page.tsx          # Weekly hours + holiday closures
│   ├── about/page.tsx          # Driven by site_content keys
│   ├── globals.css             # Design tokens + base styles
│   └── layout.tsx              # Root layout, fonts, nav, footer
├── components/
│   ├── SiteNav.tsx
│   ├── SiteFooter.tsx
│   └── LangToggle.tsx          # EN/ES toggle (localStorage)
└── lib/
    ├── supabase.ts             # Public + service-role clients
    ├── site-content.ts         # In-process cache for site_content
    ├── reservation-email.ts    # SendGrid wrapper (best-effort)
    └── types.ts
supabase/migrations/0001_restaurant.sql
```

## Customizing

- **Colors / typography**: edit the CSS custom properties in `src/app/globals.css`
- **Site name, tagline, hero, address**: edit `site_content` rows in Supabase (or via the Pixel Crew portal)
- **Menu**: insert into `menu_categories` then `menu_items`. Set `visible: false` to hide a sold-out item without deleting it.
- **Hours**: insert one row per day_of_week (0 = Sunday). Holiday closures get an `override_date` instead.

## License

MIT. Built by Pixel Crew Labs.
