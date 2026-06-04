# Content Edits Guide

How to safely change text, contact details, services, and coverage areas without breaking the site.

---

## ⚡ The golden rule

**Always edit `index.html` for content changes — never `styles.css` or `main.js`.**
Content lives in HTML. Styling lives in CSS. Behaviour lives in JS. Keep them separate.

After every edit:
1. Save the file (Ctrl/Cmd + S).
2. Refresh the browser (Live Server does this automatically).
3. Visually check that nothing has broken.

---

## 📞 Changing the phone number

The phone number `07308 480420` appears in **multiple places**. Change them ALL or the site will be inconsistent.

### Step 1 — Update the `tel:` links
These are the actual clickable phone links. They use no spaces.

In `index.html`, search (Ctrl/Cmd + F) for: `07308480420`

You'll find ~8 occurrences, each like:
```html
<a href="tel:07308480420" ...>
```

Replace every instance of `07308480420` with the new number (no spaces, no plus sign needed for UK mobiles).

### Step 2 — Update the visible text
Search for: `07308 480420` (with the space)

You'll find it written out as display text in:
- The emergency banner at the top
- The hero call-to-action button
- The nav contact stack
- The emergency CTA section
- The contact section
- The footer

Replace with the new number, formatted however you'd like it to appear (e.g. `0207 123 4567` or `+44 7308 480420`).

---

## ✉️ Changing the email address

Search for: `Kerdouservice@gmail.com`

You'll find it both as `mailto:` links and as visible text. Replace **all** instances with the new address.

```html
<!-- Both of these need updating: -->
<a href="mailto:Kerdouservice@gmail.com">Kerdouservice@gmail.com</a>
```

---

## 🔧 Editing services

All six services live in **Section 5** of `index.html`. Find the comment:

```html
<!-- 5. SERVICES -->
```

Each service is a `<div class="service-card">` block.

### To change a service's text:
Find the relevant card (e.g. "Boiler & Heating") and edit:

- `<p class="sc-title">` — the service name
- `<p class="sc-desc">` — the description paragraph
- `<ul class="sc-list">` — the bullet list (`<li>` items)
- `<div class="sc-icon">🔥</div>` — the emoji icon
- `<span class="sc-tag">Heating</span>` — the small label

### To add a new service:
1. Copy an entire existing `<div class="service-card">…</div>` block.
2. Paste it after another service card.
3. Update all the text inside.

⚠️ The grid is set to 3 columns. Adding a 7th card means you'll have 1 lonely card on the second-to-last row. Either add 2 more (for 9 total) or remove one (for 6 total).

### To make a service card "featured" (black background):
Add the class `featured`:
```html
<div class="service-card featured fade-up">
```

Only one card should be `featured` at a time, otherwise the design becomes muddy.

---

## 🗺️ Updating service areas

Areas are **Section 10** of `index.html`. Find:

```html
<!-- 10. AREAS WE COVER -->
```

Each area is a `<span class="area-tag">…</span>`.

### To add an area:
```html
<span class="area-tag">Acton — W3</span>
```

Drop it anywhere in the `<div class="areas-grid">` block. They wrap automatically.

### To remove an area:
Delete the `<span>` line.

### To change which area is highlighted in gold:
Find the line with `class="area-tag highlight"` and either:
- Change the text inside to highlight a different area, or
- Move the `highlight` class to a different `<span>`.

Only one tag should have `highlight` — it represents your home base.

---

## ⭐ Editing testimonials

Testimonials are **Section 8** of `index.html`. Each one is a `<div class="test-card">` block.

```html
<div class="test-card fade-up">
  <span class="quote-mark">"</span>
  <div class="test-stars">★★★★★</div>
  <p class="test-quote">The actual review text...</p>
  <p class="test-name">David T.</p>
  <p class="test-sub">Emergency Call-Out, W11</p>
</div>
```

Update the `test-quote`, `test-name`, and `test-sub` to reflect real customer reviews.

⚠️ **Don't fake reviews.** Use real ones with permission. If you don't have any yet, remove the section entirely (delete the whole `<section class="testimonials">…</section>` block) until you do.

---

## 🏢 Updating company information

### Gas Safe Registration Number
This is **not** in the site yet because it wasn't provided. To add it, find this line near the bottom of `index.html`:

```html
<p>© <span id="footer-year">2025</span> Kerdous Services. All rights reserved. Company Registration No. 17116738.</p>
```

Add the Gas Safe number like this:

```html
<p>© <span id="footer-year">2025</span> Kerdous Services. All rights reserved. Company Registration No. 17116738. Gas Safe Reg. No. XXXXXX.</p>
```

### Company registration number
Currently `17116738` is in the footer. To update, find the same line above and change the number.

---

## 📊 Editing hero stats

The four stat counters in the hero (24/7, 45min, 98%, 30mi) live in Section 3 of `index.html`. Find:

```html
<div class="hero-stats fade-up">
```

Each stat looks like:
```html
<div class="hero-stat">
  <div class="stat-val">45<span>min</span></div>
  <div class="stat-label">Avg Response</div>
</div>
```

The big number sits outside the `<span>`, the unit/qualifier sits inside (the `<span>` makes it gold). Edit either.

---

## 🎨 Changing the brand colours

Open `css/styles.css` and find the very top:

```css
:root {
  --gold: #C9A84C;
  --gold-light: #E2C97E;
  --gold-dark: #9A7830;
  /* ... */
}
```

Change the hex values — the entire site updates instantly. Use a tool like [coolors.co](https://coolors.co) to find harmonious palettes.

⚠️ Don't change variable **names** (e.g. don't rename `--gold` to `--brass`) — every CSS rule references these names.

---

## 🚨 What NOT to touch

- Anything inside `<head>` (meta tags, font links) — leave alone unless you know what you're doing.
- `<script src="js/main.js"></script>` — leave alone.
- The `class="..."` attributes — these connect the HTML to the CSS. Editing them will break styling.
- The `id="..."` attributes — these are anchor targets for the nav links and form labels. Editing breaks navigation.

---

## 🆘 If you break something

1. **Don't panic.** Press Ctrl/Cmd + Z to undo.
2. If you've already saved and reloaded: open VS Code's source control panel (the branch icon in the sidebar) and click "Discard Changes" if the project is in Git.
3. If not in Git: keep a copy of the original folder somewhere safe before making changes.

**Pro tip:** Initialise Git on day one (`git init` in the project folder). It costs nothing and saves you when (not if) you break something.
