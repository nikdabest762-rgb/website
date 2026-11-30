# Deploying upperedgee.com (GitHub → Netlify → your domain)

Plan: put the site live on a free Netlify address first and test it. Then switch the domain. **Your current website stays up until the very last step.**

---

## Part 1 — Get the project into GitHub

The project is already pushed to your repository **nikdabest762-rgb/website** on a branch called **`launch`**.

1. Go to https://github.com/nikdabest762-rgb/website.
2. You'll see a yellow banner: **"launch had recent pushes"**. Click **Compare & pull request**. (If there's no banner, click **Pull requests → New pull request**, then set *base: main* and *compare: launch*.)
3. Click **Create pull request**, then **Merge pull request → Confirm merge**.
4. Your `main` branch now has the full website.

**No branch there? Use the ZIP instead:**
1. Download `upper-edgee-website.zip` from the chat and unzip it.
2. On the repository page, click **Add file → Upload files**.
3. Drag in everything that was inside the unzipped folder: `site`, `netlify`, `netlify.toml`, `README.md`, `DEPLOY.md`, `LAUNCH-CHECKLIST.md` and `.gitignore`.
4. Click **Commit changes**.

---

## Part 2 — Put it on Netlify (free address first)

1. Go to https://app.netlify.com and choose **Sign up / Log in with GitHub**.
2. Click **Add new project** (some accounts say *Add new site*), then **Import an existing project → GitHub**.
3. Allow Netlify to see the **website** repository and pick it.
4. Check the settings. Netlify reads most of them from `netlify.toml`.
   - Branch to deploy: **main**
   - Base directory: *(leave empty)*
   - Build command: *(leave empty)*
   - Publish directory: **site**
5. Click **Deploy**. In about a minute you'll get an address like `something-123.netlify.app`.
6. Optional: rename it under **Project configuration → Change project name**, for example `upperedgee`, which gives you `upperedgee.netlify.app`.

### Turn on the estimate form
1. In Netlify, open **Forms** and click **Enable form detection**.
2. Go to **Deploys → Trigger deploy → Deploy project** so Netlify picks up the form.
3. Open **Forms → Form notifications → Add notification → Email notification**. Choose the **estimate** form and enter the email address where you want requests sent.

### Test everything on the Netlify address
Test on your phone and on a computer:
- [ ] Flames move. The 3D scenes tilt and turn.
- [ ] Phone menu (☰) opens and closes.
- [ ] Chimney *Needs a sweep / After a sweep*, the electric room and heat buttons, and the window/door tap all work.
- [ ] Spikey: drag him, use "Turn up the heat" (sound on), and water him three times.
- [ ] Call and Text buttons open your phone app.
- [ ] Send a **test estimate request** and confirm the email arrives and the Thanks page shows.
- [ ] The Google review stars open your Google review form.

---

## Part 3 — Connect upperedgee.com (this switches the live site)

Do this only after Part 2 checks out. **Your email (Microsoft 365 / Outlook) keeps working as long as you only change the two records below.**

### In Netlify
1. Go to **Domain management → Add a domain**, type `upperedgee.com`, then click **Verify → Add domain**.
2. Netlify will show **"Awaiting External DNS."** That's expected.

### In GoDaddy
1. Log in, then go to **Domain Portfolio → upperedgee.com → DNS** (DNS Records).
2. **A record, Name `@`:** click edit and change the value to **`75.2.60.5`**, then save.
   - If there's more than one A record named `@`, delete the extras so only `75.2.60.5` remains.
   - If there's an **AAAA** record named `@`, delete it.
3. **CNAME record, Name `www`:** click edit and change the value to your Netlify address, for example **`upperedgee.netlify.app`**, then save. It currently points to the old site.
4. **Do not touch** anything else, especially:
   - **MX** records (ending in `mail.protection.outlook.com`)
   - **TXT** records (`v=spf1 …`, `MS=…`, any verification codes)
   - **CNAME** records named `autodiscover`, `enterpriseregistration`, `enterpriseenrollment`, `lyncdiscover`, `sip`, `selector1._domainkey`, `selector2._domainkey`
   - **SRV** records and `_dmarc`
5. Scroll to **Forwarding** and make sure no domain forwarding is turned on.

### Back in Netlify
1. Wait a few minutes. It can take up to 24 hours, but it's usually under an hour.
2. Netlify turns on **HTTPS** automatically (free certificate).
3. Under **Domain management**, set **upperedgee.com** as the *primary domain*. `www` will redirect to it automatically.
4. Visit **https://upperedgee.com** and **https://www.upperedgee.com** on your phone and computer.
5. Send yourself an email to check Outlook still works.

---

## Part 4 — After launch
1. **Google Search Console:** https://search.google.com/search-console
   - Add `upperedgee.com` (Domain property). It asks you to add one **TXT** record in GoDaddy, which is safe for email.
   - Then go to **Sitemaps** and submit `https://upperedgee.com/sitemap.xml`.
2. **Google Business Profile:** make sure the website field is `https://upperedgee.com`.
3. **Old website:** once the new site has been live and working for a few days, cancel the old agency/Duda site.

## Making changes later
Edit files in GitHub, either in the browser with the ✏️ button or on a computer, and commit to `main`. Netlify republishes automatically within about a minute.
