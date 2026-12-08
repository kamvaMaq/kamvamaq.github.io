# Kamva Maqinana — Portfolio

Personal portfolio site for Kamva Maqinana, a Junior Software Developer based in
Cape Town, South Africa. Built with React, Tailwind CSS, and Framer Motion, compiled
to static files for GitHub Pages — no server, no ongoing build step required to deploy.

**Live site:** https://kamvamaq.github.io

---

## What's on the site

- **Hero** — introduction, portrait, quick stats, and CTAs (Let's Work Together / Download CV)
- **Theme toggle** — dark/light mode, respects system preference, persists via localStorage
- **About** — professional summary and core strengths
- **Tech Stack** — grouped technology badges (Languages, Backend, Frontend, Databases, Testing & Quality, Tools, AI)
- **Experience** — CAPACITI software development candidate and AI Skills Acceleration Programme participant
- **Featured Projects** — auto-rotating carousel with real screenshots, category filters,
  arrows, dots, and swipe support:
  - **Mawethu Gym Access** — ASP.NET Core MVC + React/TypeScript gym management app, live on Render
  - **Mawethu Gym Access — Manual Software Testing** — test plan, 16 manual test cases, 5 logged defects
  - **Kamvai** — AI content studio
  - **Afri-Pay Bridge** — fintech app for PayPal-to-SA-bank transfers
  - **HealthOps — Ward Management System** — ASP.NET Core MVC, Entity Framework Core, SQL Server, ASP.NET Identity
  - **CAPA-Buddy** — AI FAQ assistant (team project, credited to [NatashaNjili](https://github.com/NatashaNjili/CAPA-Buddy))
  - **INNO-Tech SentimentIQ** — customer sentiment analytics workspace (team project, credited to [sibusisomakaula](https://github.com/sibusisomakaula/INNO-Tech-SentimentIQ))
  - **TaxGuard SA** — South African personal/small-business tax companion
  - **VerseForge** — AI poetry platform in all 11 South African languages
- **Certifications** — SANCS, Coursera, Google, and Cisco credentials, with certificate PDFs
  linked where available
- **Education** — Nelson Mandela University, National Diploma in Information Technology
- **What I Bring** — four value-proposition cards
- **Contact** — working contact form (via FormSubmit.co) straight to the inbox, plus
  email/location/social links and an "open to opportunities" indicator
- **Footer** — minimal, with social links and the KM logo

**Hero stats (Featured Projects / Certifications counts) are calculated automatically**
from the `projects` and `certifications` arrays in the data file — adding a new entry
to either array updates the displayed count with no manual edit needed.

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
├── logo.png                                 KM logo (navbar, footer, favicon)
├── kamva_pic.jpg                             Hero portrait
├── Kamva_Maqinana_CV.pdf
├── SANCS_Certificate_of_Participation.pdf
├── SANCS_Certificate_of_Attendance.pdf
└── projects/                                 Project screenshots
    ├── kamvai.jpg
    ├── afripay.jpg
    ├── healthops.jpg
    ├── capabuddy.jpg
    ├── sentimentiq.jpg
    ├── taxguard.jpg
    └── verseforge.jpg
```

**Deployed files** (what's actually pushed to GitHub Pages) are the built output:
`index.html`, `assets/*.js`, `assets/*.css`, plus everything from `public/` above.

## Running it locally (for future edits)

This version needs Node.js since it's a real React build.

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # produces the static dist/ folder to deploy
```

To edit content (bio, projects, certificates, experience), edit `src/data/content.js` —
everything else reads from that single file. To add a new project or certificate, just
add a new object to the `projects` or `certifications` array; the hero stats update
automatically.

## Deploying updates

After `npm run build`, copy everything from `dist/` (which includes `index.html`,
`assets/*`, and all the public files) into the repository root, then:

```bash
git pull origin main
git add .
git commit -m "Describe your update here"
git push origin main
```

If GitHub rejects the push because the remote has diverged, and you're certain your
local folder is the correct, up-to-date version:

```bash
git push origin main --force
```

## Contact form setup note

The contact form uses FormSubmit.co with no account required — submissions go directly
to `kmaqinana08@gmail.com`. The **first** submission ever sent triggers a one-time
confirmation email that must be approved before future messages arrive automatically.

## Credits

Two projects in the Featured Projects carousel were built collaboratively as part of
team projects, credited to their primary repository owners rather than this author:
- **CAPA-Buddy** — [NatashaNjili/CAPA-Buddy](https://github.com/NatashaNjili/CAPA-Buddy)
- **INNO-Tech SentimentIQ** — [sibusisomakaula/INNO-Tech-SentimentIQ](https://github.com/sibusisomakaula/INNO-Tech-SentimentIQ)

## Author

**Kamva Maqinana**
[LinkedIn](https://www.linkedin.com/in/kamva-maqinana-977933378/) ·
[GitHub](https://github.com/kamvaMaq) ·
kmaqinana08@gmail.com
