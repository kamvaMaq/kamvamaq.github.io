# Kamva Maqinana — Portfolio

Personal portfolio site for Kamva Maqinana, a Graduate Software Developer based in
Cape Town, South Africa. Built with React, Tailwind CSS, and Framer Motion, compiled
to static files for GitHub Pages — no server, no ongoing build step required to deploy.

**Live site:** https://kamvamaq.github.io

---

## What's on the site

- **Hero** — introduction, portrait, quick stats, and CTAs (Let's Work Together / Download CV)
- **Theme toggle** — dark/light mode, respects system preference, persists via localStorage
- **About** — professional summary and core strengths
- **Tech Stack** — grouped technology badges (Languages, Backend, Frontend, Databases, Tools, AI)
- **Experience** — timeline (CAPACITI)
- **Featured Projects** — auto-rotating carousel with category filters, arrows, dots, and swipe
  support (Kamvai, Afri-Pay Bridge, Ward Management System, CAPA-Buddy, VerseForge)
- **Certifications** — SANCS, Coursera, Google, and Cisco credentials, with certificate PDFs
  linked where available
- **Education** — Nelson Mandela University, National Diploma in Information Technology
- **What I Bring** — four value-proposition cards
- **Contact** — working contact form (via FormSubmit.co) straight to the inbox, plus
  email/location/social links and an "open to opportunities" indicator
- **Footer** — minimal, with social links

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19 (Vite) |
| Styling | Tailwind CSS (dark mode via class strategy) |
| Animation | Framer Motion |
| Icons | Lucide React + custom brand SVGs (GitHub/LinkedIn) |
| Contact form | FormSubmit.co (serverless email delivery) |
| Hosting | GitHub Pages (static build output) |

## Project structure (source)

```
src/
├── components/       Navbar, Hero, About, TechStack, Experience,
│                      Projects (carousel), Certifications, Education,
│                      WhatIBring, Contact, Footer, BrandIcons
├── context/           ThemeContext.jsx (dark/light mode)
├── data/               content.js (all site copy — single source of truth)
├── App.jsx
└── main.jsx

public/
├── kamva_pic.jpg
├── Kamva_Maqinana_CV.pdf
├── SANCS_Certificate_of_Participation.pdf
├── SANCS_Certificate_of_Attendance.pdf
└── favicon.svg
```

**Deployed files** (what's actually pushed to GitHub Pages) are the built output:
`index.html`, `assets/*.js`, `assets/*.css`, plus the static files above.

## Running it locally (for future edits)

This version needs Node.js since it's a real React build.

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # produces the static dist/ folder to deploy
```

To edit content (bio, projects, certificates, experience), edit `src/data/content.js` —
everything else reads from that single file.

## Deploying updates

After `npm run build`, copy `dist/index.html`, `dist/assets/*`, and the public files into
the repository root, then:

```bash
git pull origin main
git add .
git commit -m "Describe your update here"
git push origin main
```

## Contact form setup note

The contact form uses FormSubmit.co with no account required — submissions go directly
to `kmaqinana08@gmail.com`. The **first** submission ever sent triggers a one-time
confirmation email that must be approved before future messages arrive automatically.

## Author

**Kamva Maqinana**
[LinkedIn](https://www.linkedin.com/in/kamva-maqinana-977933378/) ·
[GitHub](https://github.com/kamvaMaq) ·
kmaqinana08@gmail.com
