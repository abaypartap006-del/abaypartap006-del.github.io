# Abaypartap Singh — Portfolio Website

A cinematic, dark-luxury personal portfolio built with **pure HTML, CSS, and JavaScript** — no frameworks, no build step, no dependencies beyond Google Fonts and Font Awesome (loaded via CDN).

## File Structure

```
portfolio/
├── index.html      → All page content/sections
├── style.css       → All styling, animations, glassmorphism, color variables
├── script.js       → All interactivity (cursor, particles, typing, scroll reveal, form, etc.)
├── assets/
│   └── ambient.mp3 → (NOT INCLUDED — see "Background Music" below)
└── README.md
```

## How to Run

No build tools needed. Just open `index.html` in a browser, or for best results
(so relative paths and fonts behave correctly), serve it locally:

```bash
# Python 3
python -m http.server 8000

# Or with Node
npx serve .
```

Then visit `http://localhost:8000`.

---

## ⚠️ Things You MUST Do Before This Is "Done"

### 1. Replace placeholder contact info
Search for `your.email@example.com` in `index.html` (appears in Contact section
and Footer) and replace with your real email.

Update the `href="#"` placeholders on GitHub, LinkedIn, and project demo/source
links with your real URLs.

### 2. Add real project images
Currently each project card shows an icon placeholder (`.project-placeholder`).
To use real screenshots:
- Add images to an `assets/projects/` folder
- In `index.html`, replace each `<div class="project-placeholder">...</div>`
  with `<img src="assets/projects/your-image.jpg" alt="Project name screenshot">`

### 3. Background Music (off by default)
The music toggle button in the navbar references `assets/ambient.mp3`, which
**does not exist yet**. If you don't add a file, clicking the button does nothing
visible (it fails silently — no error to the user). To enable it:
- Add a royalty-free ambient track to `assets/ambient.mp3`
- Keep it subtle — the toggle is off by default intentionally; loud or jarring
  audio on page load is one of the fastest ways to lose visitors.

### 4. Contact Form — Currently Non-Functional
The form validates input (name/email/message) entirely client-side and shows
a "ready to send" message, but **does not actually send anything anywhere**.
Vanilla HTML/CSS/JS has no backend by definition. To make it functional, pick one:

**Option A — Formspree (easiest, no code)**
1. Create a free account at formspree.io
2. Get your form endpoint (e.g. `https://formspree.io/f/xxxxxxx`)
3. In `index.html`, change the form tag to:
   ```html
   <form class="contact-form glass-panel" id="contactForm" action="https://formspree.io/f/xxxxxxx" method="POST">
   ```
4. Remove or adjust the `setTimeout` mock-success logic in `script.js` since
   Formspree will handle the actual submission and redirect/response.

**Option B — EmailJS (client-side, more control)**
1. Sign up at emailjs.com, set up an email service + template
2. Include their SDK via CDN
3. Replace the `setTimeout` block in `script.js` (section 14) with a call to
   `emailjs.send(...)`

**Option C — Your own backend**
If you later build a small API (Node/Express, etc.), point a `fetch()` call
in `script.js` at your endpoint instead of the mock `setTimeout`.

---

## Customization Guide

### Colors
All colors are CSS variables at the top of `style.css` under `:root`. Key ones:

```css
--color-bg: #050505;        /* main background */
--color-gold: #d4af37;       /* primary accent (champagne gold) */
--color-gold-bright: #f0cf6b; /* hover/highlight gold */
--color-gold-glow: rgba(212, 175, 55, 0.35); /* glow shadows */
```

Change these to retheme the entire site instantly.

### Fonts
Loaded from Google Fonts (Montserrat + Poppins). To change, edit the `<link>`
tag in `index.html` `<head>` and update `--font-display` / `--font-body` in
`style.css`.

### Skill Percentages
Each skill card in the Skills section has a `data-progress` attribute and an
inline `style="--target: X%;"` on `.skill-bar-fill`. Update both the visible
`<span class="skill-percent">` text and the `--target` value to change levels.

### Adding/Removing Projects
Copy an existing `<article class="project-card">...</article>` block in the
Projects section and edit the icon, title, description, and tags.

### Adding/Removing Timeline Steps
Copy a `<div class="timeline-item">...</div>` block in the Journey section.

---

## Accessibility Notes

- Custom cursor and particle effects are automatically disabled for users with
  `prefers-reduced-motion` enabled, and on touch devices.
- All interactive elements have visible focus states (`:focus-visible`).
- A skip-to-content link is provided for keyboard/screen reader users.
- Form errors are announced via `role="alert"` and `aria-live`.
- Color contrast was chosen for the gold-on-black palette to meet WCAG AA for
  large text and UI elements; verify body text contrast if you customize colors.

## Performance Notes

- No external JS frameworks — fast load by default.
- Particle count reduces automatically on smaller screens.
- All animations respect `prefers-reduced-motion`.
- Fonts and icons load from CDN with `preconnect` hints.

## Deployment

This is fully static — deploy to **GitHub Pages, Netlify, Vercel, or
Cloudflare Pages** by pointing them at this folder. No build command needed
(or use a no-op build command like `echo "static site"`).
