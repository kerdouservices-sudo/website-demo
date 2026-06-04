# Kerdous Services — Website

Static marketing website for **Kerdous Services**, an emergency & domestic plumbing company serving West, North and Northwest London.

This is a **plain HTML / CSS / JavaScript** project. No build step, no frameworks, no npm install. Just open the file and it runs.

---

## 📋 Quick Facts

| | |
|---|---|
| **Company** | Kerdous Services |
| **Phone** | 07308 480420 |
| **Email** | Kerdouservice@gmail.com |
| **Company Reg No.** | 17116738 |
| **Service Area** | 30-mile radius from Notting Hill Gate |
| **Tech stack** | HTML5, CSS3, vanilla JavaScript |

---

## 🚀 Getting Started

### Prerequisites
You only need:

1. **VS Code** — [Download](https://code.visualstudio.com/)
2. **Live Server extension** for VS Code — search "Live Server" by Ritwick Dey in the Extensions panel and install it.
3. A modern browser (Chrome / Firefox / Safari / Edge).

### Open the project

1. Unzip the folder if it's compressed.
2. In VS Code: **File → Open Folder** → select the `kerdous-services` folder.
3. You should see the file tree on the left.

### Run the site locally

There are two options:

**Option A — Live Server (recommended)**
1. Right-click `index.html` in the VS Code file explorer.
2. Click **"Open with Live Server"**.
3. Your browser will open at `http://127.0.0.1:5500/index.html`.
4. Any change you save to a file auto-refreshes the page. ⚡

**Option B — Just open the file**
1. Double-click `index.html` in your file explorer (Finder / Windows Explorer).
2. It opens in your default browser. (You'll need to refresh manually after changes.)

---

## 📁 Folder Structure

```
kerdous-services/
├── index.html              ← The single page everyone sees
├── css/
│   └── styles.css          ← All styling
├── js/
│   └── main.js             ← Animations, form, footer year
├── assets/
│   └── kerdous-logo.jpg    ← Company logo
├── docs/
│   ├── DEVELOPER-GUIDE.md  ← Full junior-dev walkthrough
│   ├── CONTENT-EDITS.md    ← How to change text / phone / areas
│   ├── CONNECTING-FORM.md  ← Wire the contact form to email
│   └── DEPLOYMENT.md       ← How to put the site live
└── README.md               ← This file
```

---

## 📖 Where to learn more

| If you need to... | Read this |
|---|---|
| Understand the codebase | [`docs/DEVELOPER-GUIDE.md`](docs/DEVELOPER-GUIDE.md) |
| Change phone number, email, services, areas | [`docs/CONTENT-EDITS.md`](docs/CONTENT-EDITS.md) |
| Make the contact form actually send emails | [`docs/CONNECTING-FORM.md`](docs/CONNECTING-FORM.md) |
| Deploy the site to a real domain | [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) |

---

## ⚠️ Important to know

1. **The contact form does not send anything yet.** It only shows a confirmation message in the browser. Follow [`docs/CONNECTING-FORM.md`](docs/CONNECTING-FORM.md) to make it actually email the business owner.
2. **The Gas Safe Registration number is not yet in the footer** — only the company registration number. Add the Gas Safe number once you have it (see [`docs/CONTENT-EDITS.md`](docs/CONTENT-EDITS.md)).
3. **The site is not mobile app, just a website.** It is fully responsive though — open it on a phone and it adapts.

---

## 🤝 For the junior developer

Welcome 👋. Start with [`docs/DEVELOPER-GUIDE.md`](docs/DEVELOPER-GUIDE.md). It walks through every section of the code, explains the design decisions, and points out where you'll most commonly need to make changes.

If anything is unclear, **comments inside the HTML and CSS files explain each section**. Look for the headers like `<!-- 1. EMERGENCY TOP BANNER -->` in `index.html` and `/* ---------- 1. RESET & VARIABLES ---------- */` in `styles.css`.

Good luck!
