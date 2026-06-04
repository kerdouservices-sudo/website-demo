# Deployment Guide

How to put the Kerdous Services website live on the internet so customers can actually find it.

This is a static HTML site, which means hosting it is **cheap (free) and easy**. Three recommended options:

---

## ✅ Option 1 — Netlify (recommended)

Free for projects this size. Deploys in 60 seconds. Auto-rebuilds whenever you push code changes.

### Step 1 — Create a free Netlify account
[https://app.netlify.com/signup](https://app.netlify.com/signup)

Sign up with the business Google account or email.

### Step 2 — Drag-and-drop deploy (the simplest way)

1. After signing in, go to the Netlify dashboard.
2. You'll see a section: **"Drag and drop your site folder here"**.
3. Drag the entire `kerdous-services` folder into that box.
4. Wait ~30 seconds.
5. Netlify gives you a temporary URL like:
   ```
   https://random-words-12345.netlify.app
   ```
6. The site is live. 🎉

### Step 3 — Connect a custom domain

If you've bought `kerdousservices.co.uk` (or whatever):

1. In Netlify dashboard → **Domain settings** → **Add custom domain**.
2. Enter the domain name.
3. Netlify shows you DNS records to add at your domain registrar (e.g. GoDaddy, Namecheap, 123-reg).
4. Add those records and wait up to 24 hours for DNS to propagate.
5. Netlify auto-provisions a free SSL certificate so the site loads over HTTPS.

### Step 4 — Updates

Whenever you make changes:
1. Go to **Deploys** in the Netlify dashboard.
2. Drag-and-drop the updated folder onto the deploy area.
3. Site updates within a minute.

(There's a fancier Git-based workflow for the future — see "Going further" at the bottom.)

---

## ✅ Option 2 — Vercel

Almost identical to Netlify. Some prefer the interface.

1. Sign up at [https://vercel.com/signup](https://vercel.com/signup).
2. Click **"Add New" → "Project"**.
3. If using their drag-and-drop: drop the folder. Otherwise, connect a Git repo.
4. Click Deploy. Done.

Custom domains and SSL work the same way.

---

## ✅ Option 3 — GitHub Pages (free, requires Git)

If you're comfortable with Git, this is the most "professional" workflow.

### One-time setup

1. Create a free GitHub account: [https://github.com/signup](https://github.com/signup).
2. Install Git: [https://git-scm.com/downloads](https://git-scm.com/downloads).
3. In VS Code, open the integrated terminal (Ctrl/Cmd + `).
4. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
5. Create a new repository on GitHub (e.g. `kerdous-website`). Don't initialise it with a README.
6. Back in VS Code terminal, link and push:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/kerdous-website.git
   git branch -M main
   git push -u origin main
   ```

### Enable GitHub Pages

1. On GitHub, go to your repository → **Settings** → **Pages**.
2. Under **Source**, select **Deploy from a branch**.
3. Branch: `main`. Folder: `/ (root)`.
4. Save.
5. After 1–2 minutes, your site is live at:
   ```
   https://YOUR-USERNAME.github.io/kerdous-website/
   ```

### Updates

```bash
git add .
git commit -m "Updated phone number"
git push
```

The site auto-redeploys.

---

## 🌐 Buying a custom domain

You can buy `kerdousservices.co.uk` (or `.com`, `.london`, etc.) from any registrar:

| Registrar | Notes |
|---|---|
| [Namecheap](https://www.namecheap.com) | Often cheapest |
| [GoDaddy](https://www.godaddy.com) | Largest, sometimes pricier |
| [123-reg](https://www.123-reg.co.uk) | UK-focused |
| [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) | At-cost pricing, no markup |

A `.co.uk` domain typically costs **£8-12/year**.

After buying, you'll need to point its DNS records at your hosting provider (Netlify/Vercel/GitHub Pages all give clear instructions for this).

---

## 🔒 SSL / HTTPS

All three hosts above provide **free automatic HTTPS** via Let's Encrypt. You don't need to do anything — once the domain is connected, the green padlock appears in browsers within a few hours.

---

## 📈 Going further

Once the site is live, consider:

### 1. Set up Google Search Console
[https://search.google.com/search-console](https://search.google.com/search-console)

Verify ownership of the site, submit a sitemap, and Google will start indexing it. Free.

### 2. Set up Google Business Profile
[https://www.google.com/business/](https://www.google.com/business/)

Critical for a local plumbing business. Customers search "plumber near me" and your business appears on Google Maps with reviews, phone number, and a link to the website.

### 3. Add Google Analytics (optional)
If you want to know how many visitors the site gets:
1. Sign up at [https://analytics.google.com](https://analytics.google.com).
2. Get the tracking script.
3. Paste it into `index.html` just before `</head>`.

### 4. Switch to a Git-based deploy workflow
Once comfortable with Git, connect Netlify/Vercel directly to your GitHub repository. After that, every `git push` auto-deploys the site within seconds. No more drag-and-drop.

### 5. Add a basic `sitemap.xml` and `robots.txt`
Helps search engines crawl the site. Both are tiny text files in the project root. The junior dev can ask me (Claude) for them when you're ready.

---

## ✅ Pre-launch checklist

Before announcing the site publicly:

- [ ] All phone numbers updated and clickable (test on a phone).
- [ ] All email addresses tested (send a test enquiry).
- [ ] Contact form connected and confirmed working (see `CONNECTING-FORM.md`).
- [ ] Gas Safe Registration number added to footer.
- [ ] Tested on mobile (Chrome, Safari) and desktop (Chrome, Firefox, Safari, Edge).
- [ ] SSL/HTTPS working — green padlock visible in browsers.
- [ ] Site appears at expected custom domain.
- [ ] Google Business Profile created.
- [ ] Real customer reviews replacing the placeholder ones in the testimonials section (or section removed if none yet).

Once all that's done, you're ready to launch. Good luck!
