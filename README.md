# Upper Edgee — upperedgee.com

Chimney sweep and fireplace service website for Upper Edgee (Chino Valley, Arizona), built on the same design and code as the Cactus Flame Fireplace Co. site.

Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · Three.js / React Three Fiber · Framer Motion · Zod

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Where to edit

- **Business details** (phone, email, hours, ROC, Google review links, mascot name): `lib/site.ts`
- **Service pages** (chimney sweep, inspection, repair, gas fireplace service, stoves, maintenance, installs, sun tunnels, windows & doors): `lib/services.ts`
- **City pages** (Prescott, Prescott Valley, Chino Valley, Dewey-Humboldt, Flagstaff, Sedona): `lib/locations.ts`
- **Home page**: `app/page.tsx`
- **Obbie the fire gnome's offer**: `lib/promo.ts`
- **Project photos**: `public/photos/`

## Lead forms

Every form posts to `/api/lead`, which validates with Zod and applies spam protection (honeypot field, minimum fill time, per-IP rate limit, and optional Cloudflare Turnstile).

Every request is emailed to **both** upperedgee2026@gmail.com and upperedge1@yahoo.com (set server-side in `lib/leadRecipients.ts`, so the addresses never appear in the page's code; `LEAD_TO_EMAIL` overrides the list).
Pick one way to send (see `.env.example`):

| Option | Variables |
| --- | --- |
| Gmail (simplest, no DNS changes): Gmail address + app password | `SMTP_USER`, `SMTP_PASS` |
| Email via Resend (needs a verified domain) | `RESEND_API_KEY`, `LEAD_FROM_EMAIL` |
| Webhook (Zapier, Make, CRM…) | `LEAD_WEBHOOK_URL` |
| Turnstile (optional) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |

In production with no delivery configured, the API returns a friendly "not accepting submissions yet" error rather than silently dropping requests.

## Deploy

**Netlify** (what upperedgee.com used before): `netlify.toml` builds the Next.js app. Add the email variables above under
Project configuration → Environment variables, then redeploy. Netlify Forms is no longer used.

**Vercel** works too (import the repo, framework preset Next.js, add the same variables).

Your email (Microsoft 365 / Outlook) DNS records are not affected by deploying. Only change the `@` A record and the `www` CNAME if you move hosts.

After launch, submit `https://upperedgee.com/sitemap.xml` in Google Search Console.

## Project map

```
app/                     routes (one folder per page)
  [service]/page.tsx     the 11 service pages, driven by lib/services.ts
  service-areas/[city]/  6 city pages, driven by lib/locations.ts
  api/lead/route.ts      form endpoint
  sitemap.ts, robots.ts  SEO
components/
  mascot/                Spikey, the 3D flaming cactus (component: Cinder.tsx) (React Three Fiber)
  fireplace/             interactive 3D "how your fireplace works" explorer on the home page
  gnome/                 Obbie the fire gnome and his offer
  visuals/               illustrated fireplace, chimney, sun tunnel and window scenes, WebGL flame shader
  forms/LeadForm.tsx     the booking / estimate form
lib/                     site config, services, brands, locations, schema helpers
```

## Notes

- Project photos in `public/photos/` are Upper Edgee's own job photos. Everything else is drawn in code.
- Old upperedgee.com addresses (`/thanks`, `/terms`, `/accessibility`, `*.html`) redirect to the new pages.
- Brand names are used descriptively; no authorized-dealer claims are made.
- Respects `prefers-reduced-motion`; 3D pauses when off-screen; WebGL failures fall back to static visuals.
