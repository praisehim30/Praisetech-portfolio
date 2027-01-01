# Praisetech Portfolio Website

Your personal portfolio: demo websites showcase, services (website design first,
data analysis and graphic design supporting), pricing, blog with pictures,
project order form, and an owner backend where **you** control projects, blog
posts, prices, services, tools, testimonials, orders and site settings.

Built with **Vite + React + TypeScript + React Router**. It runs in two modes:

| Mode | When | Data |
| --- | --- | --- |
| **Demo mode** (default) | No Supabase env vars set | Seeded content; orders and edits saved in the visitor's browser only (`localStorage`). Good for showcasing, **not** for receiving real customer orders. |
| **Real backend** | `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` set | Supabase Postgres + Auth. Orders land in your backend, edits are real for every visitor. |

> Honest note: the Supabase path is code-complete following the same pattern as
> the Praisetech Coffee standalone, but it has **not been tested against a live
> Supabase project**. After connecting it (step 5), test one order, one price
> edit and one blog post yourself before announcing the site.

---

## Step 1 — Put the code on GitHub

1. On [github.com](https://github.com), click **+ → New repository**.
2. Name it `praisetech-portfolio`, choose **Public**, do **not** tick
   "Add a README" or any template — leave it completely empty.
3. Click **Create repository**.
4. Upload this project's files (everything except `node_modules/`, `dist/`
   and any real `.env` — the `.gitignore` already excludes them), or ask Muse
   to upload them for you after selecting the repo in the Muse GitHub app.

## Step 2 — Put it live free on Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and sign up / log in
   (use "Sign up with GitHub" — easiest).
2. **Add new site → Import an existing project → GitHub**, pick
   `praisetech-portfolio`.
3. Netlify reads `netlify.toml` by itself: build command `npm run build`,
   publish directory `dist`. Click **Deploy**.
4. In about a minute you get a free address like
   `https://praisetech-portfolio.netlify.app`. Open it on your phone and test:
   Home, Work filters, a project page, Pricing, Blog, and the order form.
   (In demo mode the order saves only in your browser — that is expected
   until step 5.)

Cloudflare Pages also works: build command `npm run build`, output `dist`
(the `public/_redirects` file handles page routing there).

## Step 3 — Buy your domain (Namecheap is fine — domain only)

Buy the **domain name only**. Skip Namecheap's paid hosting — Netlify hosts
the site free, and you point the domain at Netlify in step 4. That saves you
a hosting bill every year.

1. Search your name on [namecheap.com](https://www.namecheap.com), e.g.
   `praisetechhub.com` (matching your TikTok) or `praisetech.com.ng`.
2. Check the **renewal** price, not just the first-year sale price.
3. Keep the free **Domain Privacy** switched on.
4. Do not add hosting, email bundles or website-builder upsells at checkout.

## Step 4 — Connect the domain to Netlify

1. In Netlify: your site → **Domain management → Add a domain**, type your
   domain (e.g. `praisetechhub.com`) and confirm you own it.
2. Netlify will show you DNS records to set. The usual pair is:
   - An **A record**: host `@` → `75.2.60.5` (Netlify's load balancer), **or**
     Netlify may tell you to use their nameservers instead — follow what
     *your* Netlify screen shows, it is the source of truth.
   - A **CNAME record**: host `www` → `praisetech-portfolio.netlify.app`
     (your actual Netlify site name).
3. In Namecheap: **Domain List → Manage → Advanced DNS**, delete the default
   parking records, then add the records from step 2 exactly as shown.
4. Wait for DNS to spread (often minutes, up to a few hours). Netlify then
   issues a free HTTPS certificate automatically — check
   **Domain management → HTTPS** shows it active, and set your custom domain
   as the **primary domain**.
5. **Link-preview picture:** open `index.html` in the repo and change
   `og:image` / `twitter:image` from `/og-image.jpg` to the full address,
   e.g. `https://praisetechhub.com/og-image.jpg`, then push/commit. WhatsApp
   and Facebook need the full address to show your preview picture when you
   share the link. (Old previews are cached — test with a fresh paste.)

## Step 5 — Connect the real backend (Supabase) so orders reach you

Do this when you are ready for real customer orders. Until then the site
works as a showcase in demo mode.

1. Create a free project at [supabase.com](https://supabase.com).
2. **SQL Editor**: paste and run `supabase/schema.sql`, then paste and run
   `supabase/seed-demo.sql` (loads your projects, pricing, services, blog).
3. **Authentication → Users → Add user**: create your owner account with your
   email and a strong password. This is your backend login — keep it private,
   never send it to anyone (including Muse).
4. **Authentication → Providers → Email**: turn **OFF** "Allow new users to
   sign up". This matters: any signed-in user is treated as the owner, so
   public sign-ups must stay off.
5. **Project Settings → API**: copy the **Project URL** and the **anon
   public** key. Never use the `service_role` key in this website.
6. In Netlify: **Site configuration → Environment variables**, add
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then **Deploys →
   Trigger deploy** so the site rebuilds with them.
7. Test properly: open the live site, place a test order, sign in at
   `/admin` with your Supabase email/password, confirm the order is there,
   change one price, and confirm the Pricing page shows the new price.

Free-tier limits to know: Supabase free projects **pause after about a week
of inactivity** (resume them from the dashboard; the site shows demo data
until you do), and Netlify free accounts have monthly build/bandwidth
credits — plenty for a portfolio, but avoid pointless redeploys.

## Step 6 — Run your site from the backend

Open **Sign in** (`/admin`):

- **Demo mode:** first visit asks you to create a username + password
  (stored hashed in that browser only — a showcase convenience, not real
  security). No default credentials exist.
- **Real backend:** sign in with the Supabase email/password from step 5.

Tabs: **Orders** (reply on WhatsApp, mark handled), **Projects** (add/edit
demo websites with pictures and live links), **Blog** (write posts with cover
pictures; blank line = new paragraph, `##` = heading; draft or published),
**Pricing** (adjust your starting prices anytime — the site updates
immediately), **Services**, **Tools**, **Testimonials** (add only real client
quotes), **Settings** (photo, headline, phone/WhatsApp, email, socials).

Pictures: paste an image URL, or upload a file. Uploads are stored as data
in the database/browser, so keep them reasonably small (under ~500 KB);
hosting big images by URL is better.

## Local development

```bash
npm install
npm run dev      # local preview
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## What's inside

- `src/pages/` — Home, Work + project detail, Services, Pricing, Blog +
  article, Order, Admin backend
- `src/lib/seed.ts` — starting content (your 10 projects, pricing, services,
  tools, 3 blog articles). Edit here or, better, in the backend.
- `src/lib/store.tsx` — demo-mode localStorage store + Supabase store
- `supabase/schema.sql` / `seed-demo.sql` — real backend database + content
- `public/praisetech.jpg` — your photo; `public/og-image.jpg` — WhatsApp/
  Facebook link-preview picture; `public/coffee-demo.jpg` — coffee demo image
- `netlify.toml`, `public/_redirects` — hosting + routing config
- `.env.example` — the only two env vars, placeholders only
