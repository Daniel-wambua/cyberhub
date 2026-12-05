<h1 align="center">CyberHub - Cybersecurity Resource Hub</h1>
<p align="center">
<a href="https://github.com/Daniel-wambua/cyberhub"><img src="https://raw.githubusercontent.com/Daniel-wambua/cyberhub/main/public/prof.png" width="200" /><br /></a>
<i>A modern, automated cybersecurity resource hub</i>
<br />
<i>Built with Astro, featuring 738 curated resources with genuine descriptions</i>
<br />
<b>🌐 <a href="https://cyberhub.havocsec.dev">cyberhub.</a> | 📦 <a href="https://github.com/Daniel-wambua/cyberhub"><code>Resources</code></a></b> <br />
</p>

<p align="center">
  <a href="https://github.com/Daniel-wambua/cyberhub/actions/workflows/validate.yml"><img src="https://github.com/Daniel-wambua/cyberhub/actions/workflows/validate.yml/badge.svg" alt="Validate" /></a>
  <a href="https://github.com/Daniel-wambua/cyberhub/commits/main"><img src="https://img.shields.io/github/last-commit/Daniel-wambua/cyberhub?style=flat-square&logo=github" alt="Last commit" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Daniel-wambua/cyberhub?style=flat-square" alt="License" /></a>
  <a href="https://cyberhub.havocsec.dev"><img src="https://img.shields.io/badge/website-cyberhub.havocsec.dev-00D9FF?style=flat-square&logo=astro" alt="Website" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/resources-738-blue?style=flat-square" alt="738 resources" />
  <img src="https://img.shields.io/badge/categories-44-purple?style=flat-square" alt="44 categories" />
  <img src="https://img.shields.io/badge/link%20health-738%2F738-brightgreen?style=flat-square" alt="Link health" />
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs welcome" />
</p>

<p align="center">
  <a href="https://github.com/Daniel-wambua/cyberhub/stargazers"><img src="https://img.shields.io/github/stars/Daniel-wambua/cyberhub?style=flat-square&logo=github" alt="Stars" /></a>
  <a href="https://github.com/Daniel-wambua/cyberhub/network/members"><img src="https://img.shields.io/github/forks/Daniel-wambua/cyberhub?style=flat-square&logo=github" alt="Forks" /></a>
  <a href="https://github.com/Daniel-wambua/cyberhub/issues"><img src="https://img.shields.io/github/issues/Daniel-wambua/cyberhub?style=flat-square" alt="Issues" /></a>
  <a href="https://gitlab.com/richie-havoc/cyberhub"><img src="https://img.shields.io/badge/mirror-GitLab-FC6D26?style=flat-square&logo=gitlab" alt="GitLab mirror" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-5.15.4-BC52EE?style=flat-square&logo=astro" alt="Astro" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/RSS-feed-FFA500?style=flat-square&logo=rss" alt="RSS" />
  <img src="https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa" alt="PWA" />
  <img src="https://img.shields.io/badge/security%20headers-HSTS%20%2B%20CSP-2EA043?style=flat-square" alt="Security headers" />
</p>

## Motive
CyberHub was built to eliminate one of cybersecurity’s biggest time-wasters:  
> **Finding quality, up-to-date learning and research resources.**

Instead of manually maintaining endless bookmarks or relying on outdated “awesome lists,”  
CyberHub automates the entire process - collecting, verifying, and describing hundreds of tools and platforms across cybersecurity, IT, and computer science.

This project is both a **learning accelerator** and a **proof-of-concept** in intelligent automation.

<details>
  <summary>About the Developer</summary>

> **Professional Background**<br>
> I'm a cybersecurity enthusiast and  passionate about automation,Security, open-source tools, and building systems that work smarter, not harder. This project showcases modern web development practices combined with practical automation for the cybersecurity community.
>
> This resource hub automation reflects my philosophy: why manually maintain hundreds of descriptions when you can build intelligent systems that fetch, validate, and update them automatically? The entire pipeline is designed for maximum efficiency and genuine content accuracy.CyberHub is an experiment in that philosophy: build once, automate forever,Boom!!!!

</details>

---

## About

The entire pipeline is optimized for content accuracy and user experience, with automatic handling of failed requests and fallback descriptions to ensure professional presentation.

Why? ...Because why spend hours manually updating resource descriptions, when you could spend hours building an automated system that does it for you, obviously!

---

## Usage

### Single source of truth

All resources live in **`src/data/resources.json`**. Add, edit or remove an entry there and the site picks it up on the next build — no sync step, no second file. Each entry looks like this:

```json
{
  "id": 1,
  "slug": "owasp-top-ten",
  "title": "OWASP Top 10",
  "url": "https://owasp.org/www-project-top-ten/",
  "description": "The standard awareness document for web application security risks.",
  "category": "Web Security",
  "favicon": "https://www.google.com/s2/favicons?domain=owasp.org&sz=64",
  "tags": ["Web Security"],
  "lastUpdated": "2026-12-05T00:00:00.000Z",
  "verified": true,
  "likes": 0
}
```

`id` and `slug` must be unique, `category` is the sidebar bucket, and `url` must be a reachable `http(s)` link. Run `npm run check-links` before opening a PR to validate the schema, slugs and every URL.

<details><summary>Scripts</summary>

| Script              | Description                                                           | Usage                         |
| :------------------ | :-------------------------------------------------------------------- | :---------------------------: |
| `check-links`       | Validate the JSON schema and check every resource URL                 | `npm run check-links`         |
| `fetch-descriptions`| Fetch genuine descriptions for resources from their websites          | `npm run fetch-descriptions`  |
| `build`             | Build production site                                                 | `npm run build`               |
| `dev`               | Start development server at localhost:4321                            | `npm run dev`                 |
| `preview`           | Preview production build locally                                      | `npm run preview`             |

</details>

---

### Option #2 - Local
See the scripts in [`package.json`](/package.json) for all available commands. Or, just run `npm run check-links && npm run build`.

1. Clone the repo
2. Edit `src/data/resources.json` with your resources
3. Run `npm install` to install dependencies
4. Run `npm run check-links` to validate links and schema
5. Run `npm run build` to build the production site

Or, to run the development server:
1. Follow steps above (clone, edit, install)
2. Run `npm run dev` to start local server
3. Visit `localhost:4321` in your browser

<details><summary>Commands</summary>

- `npm install` - Install dependencies
- `npm run check-links` - Validate schema and check every resource URL
- `npm run fetch-descriptions` - Fetch descriptions for resources
- `npm run build` - Build production site to `./dist/`
- `npm run dev` - Start development server
- `npm run preview` - Preview production build locally
</details>

```mermaid
flowchart LR
    A1([🚀 Start<br><sup>Clone repo & install deps</sup>]) --> A2[✏️ Edit <code>src/data/resources.json</code><br><sub>Add your cybersecurity resources</sub>]
    A2 --> A3[🔗 npm run check-links<br><sub>Validate schema and catch dead links</sub>]

    %% PRODUCTION PATH
    A3 --> PROD[🌐 Production Build]
    PROD --> B1[📦 npm run build<br><sub>Generate 738 resource pages + site pages</sub>]
    B1 --> B2[🚀 Deploy <code>./dist</code><br><sub>Upload to Vercel/Netlify/Pages</sub>]
    B2 --> B3([✅ Live at your domain])

    %% DEVELOPMENT PATH
    A3 --> DEV[💻 Development]
    DEV --> C1[🧪 npm run dev<br><sub>Start dev server at <code>localhost:4321</code></sub>]
    C1 --> C2([🔍 View & edit live in browser])
    
    %% DESCRIPTION UPDATE
    A3 --> DESC[📝 Update Descriptions]
    DESC --> D1[🔍 npm run fetch-descriptions<br><sub>Fetch genuine descriptions</sub>]
    D1 --> D2([✅ Descriptions updated in <code>resources.json</code>])
```

---

---

## Features

### 🌓 Dark/Light Mode
Persistent theme toggle with smooth transitions and localStorage persistence.

### ⭐ Favorites System
Bookmark resources with localStorage persistence. Favorites are keyed by stable slugs, with automatic migration from older numeric IDs.

### 🔎 Search, Sort & Quick Switcher
Tokenized search across titles, descriptions, categories, tags and URLs; A–Z / category / featured sorting; and a `Ctrl/Cmd+K` command palette.

### 🧭 Learning Paths & Collections
`/start-here` groups curated resources into beginner-to-advanced paths and targeted collections such as Windows privilege escalation, detection engineering, cloud attack paths and homelab security.

### 📊 Stats & Link Health
`/stats` shows category counts and the latest automated link-check report from `src/data/link-health.json`.

### 📱 Mobile Friendly
Responsive design with mobile filter drawer, focus trap, Esc handling and touch-optimized controls.

### 🎯 SEO Optimized
Stable resource slugs, category landing pages, per-resource Open Graph/Twitter cards, canonical URLs, BreadcrumbList JSON-LD, RSS feed and JSON feed.

### 📡 Feeds & API
- `/feed.xml` — RSS 2.0
- `/resources.json` — full catalogue JSON

### 📲 Installable PWA
Web app manifest, icons and an app-shell service worker with network-first navigation.

### 🔒 Security Headers
`vercel.json` sets HSTS, `X-Content-Type-Options`, `X-Frame-Options`, Referrer-Policy, Permissions-Policy and a report-only CSP.

---

## Project Structure

```
/
├── public/             # Static assets (icons, social image, manifest, service worker, robots.txt)
├── src/
│   ├── components/     # Astro components (ResourceCard, CommandPalette, SiteMeta, etc.)
│   ├── data/           # resources.json (source of truth), collections.json, link-health.json
│   ├── lib/            # Site constants, category + slug helpers
│   ├── pages/          # Home, resource/[slug], category/[slug], start-here, stats, submit, feeds, sitemap
│   ├── scripts/        # Optional metadata/description helpers
│   └── styles/         # Global styles (dark/light themes)
├── scripts/            # check-links.mjs — schema, slug, duplicate and dead-link checker
├── .github/            # Issue templates, PR template, validation + GitLab mirror workflows
├── check-progress.sh   # Description fetching progress checker
└── package.json        # Dependencies and scripts
```

---

## Screenshot

<h3 align="center">Desktop 🖥️</h3>
<p align="center"><img width="650" src="https://raw.githubusercontent.com/Daniel-wambua/cyberhub/main/public/laptop.png" alt="Desktop View" /></p>

<h3 align="center">Mobile 📱</h3>
<p align="center"><img width="350" src="https://raw.githubusercontent.com/Daniel-wambua/cyberhub/main/public/mobile.jpg" alt="Mobile View" /></p>

---

## Tech Stack

- **Framework**: [Astro](https://astro.build/) 5.15.4
- **Styling**: [TailwindCSS](https://tailwindcss.com/) 3.4
- **HTML Parsing**: [JSDOM](https://github.com/jsdom/jsdom) 27.1
- **Data Format**: JSON (`src/data/resources.json`)
- **Node.js**: v24.11.0 (ES Modules)
- **Deployment**: Vercel / Netlify / GitHub Pages

---

## Contributing

GitHub is the primary repository; GitLab is an automatic mirror. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** for the resource schema, category rules and PR checklist.

- **Add a resource:** open an issue or edit `src/data/resources.json`.
- **Report a dead link:** use the dead-link issue template.
- **Pull requests:** `npm run check-links && npm run build` must pass.

See **[MIRROR_SETUP.md](MIRROR_SETUP.md)** for the GitHub → GitLab mirror configuration.

---

## Attribution/credits
This project was made possible by the following open-source libraries:

- [Astro](https://astro.build/)
- [TailwindCSS](https://tailwindcss.com/)
- [JSDOM](https://github.com/jsdom/jsdom)
- [node-fetch](https://github.com/node-fetch/node-fetch)

---

## License

> _**[CyberHub](https://github.com/Daniel-wambua/cyberhub)** is licensed under [MIT](https://github.com/Daniel-wambua/cyberhub/blob/HEAD/LICENSE) © [Havoc](https://lab.havocsec.dev) 2025._<br>
> <sup align="right">For information, see <a href="https://tldrlegal.com/license/mit-license">TLDR Legal > MIT</a></sup>

<details>
<summary>Expand License</summary>

```
The MIT License (MIT)
Copyright (c) Havoc <havoc@havocsec.dev>

Permission is hereby granted, free of charge, to any person obtaining a copy 
of this software and associated documentation files (the "Software"), to deal 
in the Software without restriction, including without limitation the rights 
to use, copy, modify, merge, publish, distribute, sub-license, and/or sell 
copies of the Software, and to permit persons to whom the Software is furnished 
to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all 
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE AND NON INFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

</details>

<!-- License + Copyright -->
<p align="center">
  <i>© <a href="https://lab.havocx.me">Havoc</a> 2025</i><br>
  <i>Licensed under <a href="https://opensource.org/licenses/MIT">MIT</a></i><br>
  <a href="https://gitlab.com/richie-havoc"><img src="https://i.ibb.co/4KtpYxb/octocat-clean-mini.png" /></a><br>
  <sup>Thanks for visiting :)</sup>
</p>

<!-- Hacker ASCII Art -->
<!-- 
    _______  __   __  _______  _______  ______    __   __  __   __  _______ 
   |       ||  | |  ||  _    ||       ||    _ |  |  | |  ||  | |  ||  _    |
   |       ||  |_|  || |_|   ||    ___||   | ||  |  |_|  ||  | |  || |_|   |
   |       ||       ||       ||   |___ |   |_||_ |       ||  |_|  ||       |
   |      _||_     _||  _   | |    ___||    __  ||       ||       ||  _   | 
   |     |_   |   |  | |_|   ||   |___ |   |  | ||   _   ||       || |_|   |
   |_______|  |___|  |_______||_______||___|  |_||__| |__||_______||_______|
-->







