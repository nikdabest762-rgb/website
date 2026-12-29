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
- **Obbie's answers**: `lib/obbie/answers.ts` (built in, free) and `lib/obbie/prompt.ts` (rules for the AI)
- **Project photos**: `public/photos/`

## Lead forms

**On Netlify (no setup):** every form posts in the background to Netlify Forms as the **estimate** form, the same form name the old upperedgee.com used, so the email notifications already set up under Netlify → Forms → Form notifications keep working. `public/__forms.html` is what lets Netlify detect the form; keep "Form detection" turned on.

**Emails from the site itself:** after Netlify saves a request, the form also calls `/api/lead`, which emails both inboxes and sends the customer the automatic reply in `lib/autoReply.ts` (only if they gave an email). This needs the settings in the table below; without them, only the Netlify notification goes out.

**Anywhere else (or as a backup):** if Netlify Forms isn't available, the form falls back to `/api/lead`, which validates with Zod, applies spam protection and emails **both** upperedgee2026@gmail.com and upperedge1@yahoo.com (set in `lib/leadRecipients.ts`; `LEAD_TO_EMAIL` overrides). That path needs one of:

| Option | Variables |
| --- | --- |
| Gmail (simplest, no DNS changes): Gmail address + app password | `SMTP_USER`, `SMTP_PASS` |
| Email via Resend (needs a verified domain) | `RESEND_API_KEY`, `LEAD_FROM_EMAIL` |
| Webhook (Zapier, Make, CRM…) | `LEAD_WEBHOOK_URL` |
| Turnstile (optional) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |

## Obbie's AI answers (optional)

Tapping Obbie opens a question box. Out of the box he answers from the facts on this site (`lib/obbie/answers.ts`), which costs nothing. To let an AI write the answers, add these in Netlify → Environment variables and redeploy:

| Variable | What it is |
| --- | --- |
| `ANTHROPIC_API_KEY` | Key from platform.claude.com, on an account owned by Upper Edgee. Prepaid; keep auto-reload off so the balance is the spending cap. |
| `OBBIE_MODEL` | Optional. Which Claude model answers (default `claude-opus-5-6`). |

The AI only gets facts from this site, never quotes prices, and emergencies (gas smell, carbon monoxide alarm, chimney fire) always get fixed wording. If the AI is off, out of credit or slow, the built-in answers take over.

## Deploy

**Netlify** (what upperedgee.com uses): `netlify.toml` builds the Next.js app. Forms keep using Netlify Forms, so nothing else needs setting up.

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
  mascot/                Gilly the Kid, the 3D Gila monster (component: Gilly.tsx) (React Three Fiber)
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
