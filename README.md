# Bhushan Kirve — Portfolio Website

Static portfolio built with semantic HTML5, custom CSS (dark-first design
system), and vanilla JS. Zero frameworks, zero build tools.

## Running locally

**Option 1 — Python (recommended):**
```bash
cd portfolio
python3 -m http.server 8080
```
Open http://localhost:8080

**Option 2 — Node.js:**
```bash
cd portfolio
npx serve .
```

**Option 3 — VS Code Live Server:**
Right-click index.html → "Open with Live Server"

> Note: double-clicking index.html may work visually but
> bypass `localhost` — use a local server for full accuracy.

## File structure
```
portfolio/
├── index.html           ← Full page (all 6 sections)
├── css/
│   └── styles.css       ← Dark/light theme, all layout
├── js/
│   └── main.js          ← Theme, nav, scroll, form, typed effect
├── assets/
│   └── Bhushan_Kirve_Resume.pdf   ← DROP YOUR RESUME PDF HERE
└── README.md
```

## Personalisation checklist
- [ ] Drop your resume PDF into assets/ as `Bhushan_Kirve_Resume.pdf`
- [ ] Update LinkedIn/GitHub URLs in index.html (search for `bhushankirve`)
- [ ] Update `assetcues.com` project link if needed
- [ ] Add a real profile photo in the hero (optional — add an <img> in .hero__visual)
- [ ] Update the <link rel="canonical"> URL with your actual domain
- [ ] Update og:url and og:image meta tags

## Deploying (free options)

**Netlify (easiest):**
1. Go to netlify.com → "Add new site" → "Deploy manually"
2. Drag your portfolio/ folder onto the page
3. Done — you get a free `.netlify.app` URL

**GitHub Pages:**
1. Push the folder to a GitHub repo (e.g. `bhushankirve.github.io`)
2. Settings → Pages → Source: main branch / root
3. Your site is live at `https://bhushankirve.github.io`

**Vercel:**
```bash
npm i -g vercel
cd portfolio
vercel
```

## SEO testing steps

1. **Structured data**: paste your URL into
   https://search.google.com/test/rich-results
2. **Meta tags**: https://metatags.io
3. **Lighthouse**: Chrome DevTools → Lighthouse tab → run audit
   (aim for 90+ on Performance, Accessibility, Best Practices, SEO)
4. **HTML validation**: https://validator.w3.org/#validate_by_upload
5. **Accessibility**: install axe DevTools extension → F12 → axe tab → Scan

## Optional enhancements roadmap (no Angular needed)

1. **Blog/updates section**: a JSON file (`assets/posts.json`) read with
   `fetch()` and rendered with `innerHTML` — effectively the component
   data pattern Angular uses, without the framework.

2. **Filtering projects by tag**: a `data-tags` attribute on each card,
   hidden/shown with `.classList.toggle('hidden', ...)` — mirrors
   Angular's *ngIf without the compiler.

3. **Dark/light theme toggle animation**: add a `.theme-transitioning`
   class before the swap and remove it after 300ms — same effect as an
   Angular animation trigger.

4. **Contact form backend**: plug in Formspree (`action` URL on the form)
   or Netlify Forms (`netlify` attribute) — zero server code needed.

5. **PWA/offline**: add a `manifest.json` and a minimal service worker
   that caches HTML/CSS/JS — makes the site installable from mobile Safari.

