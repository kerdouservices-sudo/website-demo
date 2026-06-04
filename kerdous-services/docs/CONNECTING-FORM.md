# Connecting the Contact Form

Right now, the contact form **does not actually email anyone**. It just shows a thank-you message and clears the fields.

This guide walks through the easiest way to make it work: **Formspree** (free, no backend code needed).

There are alternatives at the bottom if you prefer something else.

---

## ✅ Option 1 — Formspree (recommended, easiest)

### What is Formspree?
A service that turns any HTML form into a real email-sending form. You point your form at their server, they email submissions to whatever address you choose. Free for 50 submissions/month.

### Step 1 — Create a Formspree account
1. Go to [https://formspree.io](https://formspree.io).
2. Sign up with the business email: **Kerdouservice@gmail.com**.
3. Verify the email when prompted.

### Step 2 — Create a new form
1. Click **"New Form"**.
2. Name it: `Kerdous Services Contact`.
3. Set the recipient email: `Kerdouservice@gmail.com`.
4. Save. Formspree gives you a **form endpoint URL** like:
   ```
   https://formspree.io/f/abcdwxyz
   ```
   Copy this — you'll need it.

### Step 3 — Update `index.html`

Find this line (Section 11, the contact form):

```html
<form class="contact-form" id="contact-form" novalidate>
```

Replace it with:

```html
<form class="contact-form" id="contact-form" action="https://formspree.io/f/YOUR_ENDPOINT_ID" method="POST">
```

⚠️ Replace `YOUR_ENDPOINT_ID` with the actual ID from your Formspree URL. So if Formspree gave you `https://formspree.io/f/abcdwxyz`, the line becomes:

```html
<form class="contact-form" id="contact-form" action="https://formspree.io/f/abcdwxyz" method="POST">
```

### Step 4 — Update `js/main.js`

Open `js/main.js`. Find this function:

```js
function initContactForm() {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  // ...
}
```

**Replace the entire function** with this version, which sends the form to Formspree via fetch:

```js
function initContactForm() {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (!form || !status) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Validate
    var name = form.querySelector('#name').value.trim();
    var phone = form.querySelector('#phone').value.trim();
    var postcode = form.querySelector('#postcode').value.trim();
    var jobType = form.querySelector('#job-type').value;

    if (!name || !phone || !postcode || !jobType) {
      status.textContent = 'Please fill in all required fields.';
      status.style.color = '#9A7830';
      return;
    }

    // Send to Formspree
    var data = new FormData(form);
    status.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        if (response.ok) {
          status.textContent =
            'Thank you, ' + name + '! We will be in touch shortly. ' +
            'For emergencies please call 07308 480420 directly.';
          form.reset();
        } else {
          status.textContent =
            'Something went wrong. Please call 07308 480420 instead.';
        }
        status.style.color = '#9A7830';
      })
      .catch(function () {
        status.textContent =
          'Network error. Please call 07308 480420 instead.';
        status.style.color = '#9A7830';
      });
  });
}
```

### Step 5 — Test it

1. Save both files.
2. Open the site in your browser.
3. Fill in the form with **your own** details (use a real email/phone you can verify).
4. Submit.
5. Check the inbox at `Kerdouservice@gmail.com` — the submission should arrive within seconds.

The first submission triggers a **Formspree verification email** to the recipient. Click the link in it to activate the form. After that, all submissions land in the inbox automatically.

---

## ✅ Option 2 — Netlify Forms (if hosting on Netlify)

If you deploy the site to Netlify (see `DEPLOYMENT.md`), you can use **Netlify Forms** instead — built in, no third-party signup.

### Step 1 — Add `data-netlify="true"` to the form tag

In `index.html`, change:

```html
<form class="contact-form" id="contact-form" novalidate>
```

To:

```html
<form class="contact-form" id="contact-form" name="kerdous-contact" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="kerdous-contact" />
```

### Step 2 — Deploy to Netlify

Once deployed, Netlify auto-detects the form and starts collecting submissions. View them in your Netlify dashboard under **Forms**.

You can also configure Netlify to email you when a submission arrives:
1. Netlify dashboard → **Forms** → **Settings & usage**.
2. Add a notification email: `Kerdouservice@gmail.com`.

### Step 3 — Keep the JS validation

The validation code in `js/main.js` still works — it just blocks the submit until the form is valid, then lets Netlify take over.

---

## ✅ Option 3 — Web3Forms (free, no signup)

If you want zero account setup, use [Web3Forms](https://web3forms.com).

1. Visit Web3Forms, enter the recipient email (`Kerdouservice@gmail.com`), and they email you an **access key**.
2. In `index.html`, change the form tag to:
   ```html
   <form class="contact-form" id="contact-form" action="https://api.web3forms.com/submit" method="POST">
     <input type="hidden" name="access_key" value="YOUR_KEY_FROM_EMAIL" />
   ```
3. The fetch code from Option 1's Step 4 works as-is.

---

## 🔍 Troubleshooting

**"The form submits but no email arrives"**
- Check spam/junk folder.
- Make sure you clicked the verification email Formspree sent on the first submission.
- In Formspree dashboard → **Submissions**, confirm the submission arrived. If yes, the issue is email delivery, not the form.

**"The form doesn't submit at all"**
- Open browser DevTools (right-click → Inspect → Console tab).
- Submit the form. Look for red error messages.
- Most common cause: typo in the Formspree endpoint URL.

**"It works locally but not when deployed"**
- Some hosts block Formspree. Switch to Netlify Forms (Option 2) if hosting on Netlify.

---

## 🛡️ A note on spam

Once the form is live and indexed by Google, **bots will start submitting spam**. Formspree has built-in spam filtering, but for extra protection enable **reCAPTCHA** in your Formspree settings. Free, takes 2 minutes.
