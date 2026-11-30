# Launch checklist

## Must fix before switching the domain
- [ ] **Windows & doors card photo:** `site/assets/img/window-install.jpg` is an Adobe Stock image (`AdobeStock_661437728`). Buy its license on Adobe Stock, or replace it with your own job photo or a free Pexels/Unsplash photo. Keep the same file name.
- [ ] **Sun tunnels card photo:** `site/assets/img/sun-tunnel.jpg` is a small copy of a manufacturer's ad from a Google search. Replace it with your own install photo or a free Pexels/Unsplash photo. Keep the same file name.

## Should do right away
- [ ] **Google review link:** in Google Business Profile, tap **Ask for reviews** and copy the `g.page/r/…/review` link. In `site/index.html`, replace the two links ending in `,3,,,,` with it. This opens more reliably on phones.
- [ ] **Estimate form email alerts:** in Netlify, go to Forms → Form notifications.
- [ ] **Test on real phones:** iPhone Safari and an Android phone. Include an older phone if you can.
- [ ] **Owner photo:** the "Why Upper Edgee" section shows an "N" circle for now. Send a photo and it goes in its place.
- [ ] **Review count:** the page shows "5.0 / 16 Google reviews". Update `site/index.html` if that has changed, or turn on live reviews (below) and it updates itself.
- [ ] **Legal pages:** read `/privacy`, `/terms` and `/accessibility`. They're plain-language starting points, not legal advice.

## Optional: live Google review cards
The three review cards stay hidden until this is set up. Google charges for API use beyond its free monthly allowance, so set a budget alert.
1. In Google Cloud Console, create a project, enable **Places API (New)**, and create an **API key**. Restrict the key to Places API.
2. Find your **Place ID** with Google's Place ID Finder. It starts with `ChIJ`.
3. In Netlify, go to **Project configuration → Environment variables** and add:
   - `GOOGLE_PLACES_API_KEY` = your key
   - `GOOGLE_PLACE_ID` = your Place ID
4. Trigger a deploy. The cards fill with your latest Google reviews, and the rating and count update automatically.

## Later (growth)
- Service pages: Fireplaces, Electric Fireplaces, Gas Inserts, Wood & Pellet Stoves, Chimney, Sun Tunnels, Windows & Doors.
- Town pages, but only where you have real local jobs, photos and reviews (Prescott area first, then places like Phoenix and Flagstaff).
- Swap the Google Fonts link for self-hosted fonts (slightly faster, nothing sent to Google).
- 3D logo, if you send a vector logo file (SVG, AI or EPS).
