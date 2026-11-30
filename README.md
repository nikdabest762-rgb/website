# Upper Edgee — upperedgee.com

The official website for Upper Edgee (Chino Valley, Arizona). It covers fireplaces, electric fireplaces, chimney care, sun tunnels, and windows and doors.

It's a fast static website. There are no packages to install and no build step. Netlify serves the `site` folder exactly as it is.

## What's in this project

```
site/                     ← the website (Netlify publishes this folder)
  index.html              ← homepage
  privacy.html, terms.html, accessibility.html
  thanks.html             ← shown after someone sends the estimate form
  404.html                ← "page not found"
  robots.txt, sitemap.xml ← for Google
  favicon-32.png, apple-touch-icon.png, icon-512.png
  assets/css/site.css     ← all styles
  assets/js/site.js       ← fires, 3D scenes, Spikey, toggles, live reviews
  assets/js/menu.js       ← phone menu
  assets/img/             ← logo and photos
netlify/functions/reviews.mjs  ← optional live Google reviews
netlify.toml              ← Netlify settings (publish folder, clean URLs, headers)
DEPLOY.md                 ← step-by-step: GitHub → Netlify → upperedgee.com
LAUNCH-CHECKLIST.md       ← things to finish before or right after launch
```

## Features
- Interactive 3D fireplace hero with realistic animated flames. It uses WebGL, and phones that can't run it get a simple glow instead.
- 3D explainers: gas insert, electric fireplace room switcher, chimney backdraft (clean vs. needs a sweep), sun tunnel, and windows and doors.
- Spikey the mascot:
  - drag to spin him
  - tap or "Turn up the heat" for a guitar solo (made by the browser, nothing to license)
  - water him three times to make it rain money
- Estimate form handled by **Netlify Forms**: no server, and submissions can be emailed to you.
- Google review stars and links. Live review cards turn on once a Google API key is added.
- Mobile layout with a phone menu and a sticky Call / Text / Estimate bar.
- Animations stop for visitors whose devices ask for reduced motion.
- SEO basics: page titles and descriptions, LocalBusiness schema, sitemap, robots.txt, and share image.

## Previewing changes
Push to GitHub. Netlify builds a preview link for every branch and pull request.

To preview on your own computer, run a simple local server from the `site` folder (for example `python3 -m http.server`) and open http://localhost:8000. Double-clicking `index.html` won't load everything, because the site uses root paths like `/assets/...`.

## Editing
- Text: `site/index.html`
- Colors and spacing: `site/assets/css/site.css`
- Photos: replace the file in `site/assets/img/` and keep the same name, or update the name in `index.html`.

The homepage interactions in `site.js` are tied to `data-ref`, `data-on`, `data-bind-*` and `data-text` attributes in `index.html`. Keep those attributes when you edit nearby markup.
