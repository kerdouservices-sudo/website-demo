# Developer Guide

A walkthrough of the Kerdous Services codebase, written for a junior developer.

---

## Table of contents

1. [Mental model — what is this site?](#1-mental-model)
2. [The three files that matter](#2-the-three-files-that-matter)
3. [Walking through `index.html`](#3-walking-through-indexhtml)
4. [Walking through `styles.css`](#4-walking-through-stylescss)
5. [Walking through `main.js`](#5-walking-through-mainjs)
6. [How the design system works](#6-how-the-design-system-works)
7. [Common tasks cheat sheet](#7-common-tasks-cheat-sheet)

---

## 1. Mental model

This is a **static one-page marketing website**. There is no backend, no database, no build pipeline. The browser:

1. Loads `index.html`.
2. Reads the `<link>` tag and downloads `css/styles.css`.
3. Reads the `<script>` tag at the bottom and runs `js/main.js`.
4. Done.

If you've worked with React/Vue/Next before — forget all of that. There's no JSX, no components, no state management, no `npm install`. You're editing real HTML files that browsers render directly. This is a feature, not a limitation: the site loads instantly and is trivial to host.

---

## 2. The three files that matter

| File | Purpose | When you'll touch it |
|---|---|---|
| `index.html` | All page structure & content (text, services, areas, contact info) | When wording, services, postcodes, or images change |
| `css/styles.css` | All styling — colours, spacing, fonts, layout, responsiveness | When you need to change how things look |
| `js/main.js` | Scroll animations, contact form, footer year | When making the form work or adding interactivity |

**Don't touch** `assets/kerdous-logo.jpg` unless the brand updates the logo. If it does, just replace that file with one named exactly the same — the site will pick it up automatically.

---

## 3. Walking through `index.html`

The HTML is split into 12 numbered sections marked by big comment banners. Use **Ctrl/Cmd + F** to jump between them:

```
<!-- 1. EMERGENCY TOP BANNER -->
<!-- 2. NAVIGATION -->
<!-- 3. HERO — LOGO CENTERPIECE -->
<!-- 4. SCROLLING TRUST MARQUEE -->
<!-- 5. SERVICES -->
<!-- 6. WHY US -->
<!-- 7. HOW IT WORKS -->
<!-- 8. TESTIMONIALS -->
<!-- 9. EMERGENCY CTA -->
<!-- 10. AREAS WE COVER -->
<!-- 11. CONTACT FORM -->
<!-- 12. FOOTER -->
```

### Section-by-section

**1. Emergency top banner** — Thin black bar at the very top with the pulsing dot and phone number. Always visible.

**2. Navigation** — Sticky bar with the logo (left), section links (centre), phone + email + Book button (right). It "sticks" to the top when you scroll.

**3. Hero — Logo Centerpiece** — The big landing area. The logo sits inside a rotating gold ring (`<div class="hero-logo-ring">`) over a soft glow (`<div class="hero-glow">`). Below: headline, paragraph, two buttons, and the four stat counters (24/7, 45min, 98%, 30mi).

**4. Marquee** — The thin gold bar that scrolls trust signals horizontally. It's a CSS animation; no JavaScript involved.

**5. Services** — Six service cards in a 3×2 grid. The first one (`<div class="service-card featured">`) has a black background to draw attention to the Emergency service. Hover any card to see a subtle lift + gold underline.

**6. Why Us** — Black section. Headline on the left, five "feature rows" stacked on the right.

**7. How It Works** — Four-step process timeline with numbered gold circles connected by a dashed line.

**8. Testimonials** — Three review cards with ratings. The first card is the dark featured one. The "4.9 ★★★★★ Google Reviews" block sits in the section header.

**9. Emergency CTA** — Big black band with "PLUMBING EMERGENCY?" headline and the prominent phone number button. The faint giant "EMERGENCY" word in the background is a `::before` pseudo-element.

**10. Areas** — Coverage tags. The W11 (Notting Hill Gate) tag has class `highlight` so it stands out gold.

**11. Contact** — Two columns: contact info on the left, the form on the right. The form is handled in `main.js` and currently just shows a thank-you message — see `CONNECTING-FORM.md` for making it actually email.

**12. Footer** — Logo, contact block, three columns of links, then the copyright/registration line at the bottom.

---

## 4. Walking through `styles.css`

The CSS is also numbered. Same trick — Ctrl/Cmd + F:

```
/* ---------- 1. RESET & VARIABLES ---------- */
/* ---------- 2. EMERGENCY TOP BANNER ---------- */
/* ---------- 3. NAVIGATION ---------- */
/* ---------- 4. HERO — LOGO CENTERPIECE ---------- */
/* ---------- 5. MARQUEE ---------- */
/* ---------- 6. SHARED SECTION STYLES ---------- */
/* ---------- 7. SERVICES ---------- */
/* ---------- 8. WHY US ---------- */
/* ---------- 9. PROCESS ---------- */
/* ---------- 10. TESTIMONIALS ---------- */
/* ---------- 11. EMERGENCY CTA ---------- */
/* ---------- 12. AREAS ---------- */
/* ---------- 13. CONTACT FORM ---------- */
/* ---------- 14. FOOTER ---------- */
/* ---------- 15. SCROLL ANIMATIONS ---------- */
/* ---------- 16. RESPONSIVE — MOBILE ---------- */
```

### Important things to know

**CSS variables** — At the top of the file:

```css
:root {
  --black: #0c0c0c;
  --gold: #C9A84C;
  --gold-light: #E2C97E;
  --gold-dark: #9A7830;
  /* ...etc */
}
```

If you want to tweak the brand colours globally, change them here once and the whole site updates. To use them elsewhere: `color: var(--gold);`.

**Two fonts**

```css
--font-display: 'Bebas Neue', sans-serif;  /* Big, condensed, ALL CAPS feel */
--font-body: 'DM Sans', sans-serif;        /* Clean readable body text */
```

Both come from Google Fonts (loaded in `index.html`'s `<head>`).

**Mobile layout** — Section 16 contains all the `@media (max-width: 960px)` and `@media (max-width: 480px)` rules. When the browser is narrower than 960px, those rules kick in and override the desktop layout — collapsing grids, hiding the nav links, shrinking the logo, etc.

---

## 5. Walking through `main.js`

The JavaScript is small (~80 lines) and has three jobs:

```js
function initFadeAnimations() { ... }   // 1. Fade-in on scroll
function initContactForm() { ... }      // 2. Handle form submit
function setFooterYear() { ... }        // 3. Auto-update © year
```

It's wrapped in an IIFE (`(function () { ... })()`) just to keep variables out of the global namespace — that's why everything is indented one extra level.

**Key thing to know:** the contact form submission currently just shows a thank-you message. To wire it up to actually email someone, see `CONNECTING-FORM.md`.

---

## 6. How the design system works

The whole site uses a small, repeatable system. Once you understand these patterns, you can build new sections without copying-pasting blindly.

### Typography scale

| Element | Font | Size | Use |
|---|---|---|---|
| Headlines | Bebas Neue | clamp(2.4rem, 4vw, 4rem) | Section H2s |
| Body | DM Sans | 0.78rem – 0.92rem | Most paragraph text |
| Eyebrows | DM Sans uppercase | 0.58rem | Small labels above H2s |

### Three reusable button classes

```html
<a class="btn-gold">Solid gold button</a>
<a class="btn-ghost">Transparent outlined button</a>
<a class="btn-call">Big phone-number button (hero CTA)</a>
```

### Section pattern

Every major section follows this structure:

```html
<section class="section-name" id="section-id">
  <div class="section-header">
    <p class="section-eyebrow">Small label</p>
    <h2 class="section-h2">Big <span>headline</span></h2>
  </div>
  <!-- content -->
</section>
```

The `<span>` inside the headline turns gold automatically.

---

## 7. Common tasks cheat sheet

### "Change the phone number"
Search `07308480420` in `index.html` (8 places) and `07308 480420` in display text. Update consistently. **See `CONTENT-EDITS.md` for the safe way.**

### "Add a new service card"
In `index.html`, find Section 5 (Services). Copy one of the existing `<div class="service-card">…</div>` blocks and edit the contents.

### "Change a colour"
Edit the variable in `styles.css` Section 1 (`:root { ... }`). It propagates everywhere.

### "Make the form work"
Read `CONNECTING-FORM.md` — it explains how to use Formspree (5 minutes, free).

### "Put the site live on the internet"
Read `DEPLOYMENT.md` — Netlify or Vercel, both free for a site this size.

### "The logo looks wrong / I want to update it"
Replace `assets/kerdous-logo.jpg` with a new file using the **exact same filename**. Done.

---

## A note on browser DevTools

Right-click anywhere on the page → **Inspect**. This opens DevTools where you can:

- See the HTML structure live.
- Click an element to see exactly which CSS rules are styling it.
- Edit CSS in the browser to test changes before saving them in `styles.css`.

This is your most powerful debugging tool. Use it constantly.
