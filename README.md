# Metwaly Mohamed | Freelance portfolio

My freelance portfolio. I am a full-stack web developer in Egypt. The site shows what I build, how I work and my projects, and has one WhatsApp button to contact me.

Live preview: https://metwaly-freelance.vercel.app (hidden from search engines for now)

![Desktop](docs/desktop.png)

<img src="docs/mobile.png" alt="Mobile view" width="280">

## What it is
- One-page site with a sticker look: thick outlines, bright colours, tilted stickers.
- Arabic (RTL) by default, English with one tap. The choice is saved in the visitor's browser. `?lang=en` forces English.
- Sections: hero, services, case studies (ONE KEBDA, EVO Café menu, Dr. Mostafa Matter Pharmacy, FreshCart, SocialHub, NGL API), how I work, skills, about, contact.
- Pricing is "contact for a quote", not listed.
- Downloadable freelance CVs in Arabic and English (`cv/`).
- Respects `prefers-reduced-motion`.

## Stack
Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
Fonts are self-hosted (Cairo and JetBrains Mono), so nothing loads from Google at runtime.

## Run locally
```bash
git clone https://github.com/Mtwlii/metwaly-freelance-site.git
cd metwaly-freelance-site
python3 -m http.server 8000
# open http://localhost:8000
```
Any static file server works. Opening `index.html` directly also works.

## Deploy
Static hosting, no settings needed. On Vercel, Netlify or Cloudflare Pages, import the repo and leave the build command and output directory empty (the root is the site).

## Structure
```
index.html     page shell
styles.css     all styles, including the RTL and mobile rules
app.js         all copy (Arabic + English), rendering and interactions
fonts.css      @font-face rules for the self-hosted fonts
fonts/         Cairo and JetBrains Mono (woff2)
img/           avatar cutout and project screenshots (WebP)
cv/            freelance CV PDFs (EN + AR)
docs/          README screenshots
```

## Editing content
All text lives in `app.js`, in one Arabic block and one English block. The link to my job site is turned off. Setting `SITE.jobSiteUrl` at the top of `app.js` would turn it on.

## Privacy
Only a transparent cutout avatar is used. No tracking, no cookies, no analytics, no secrets in this repo. The contact details on the page and in the CVs are the ones I use for work.

## License
All rights reserved. The code is public so you can read it and learn from it. Please do not republish the design, text, photos or CVs as your own. For anything else, write to metwlii.dev@gmail.com.
