<h1 align="center">CyberHub - Cybersecurity Resource Hub</h1>
<p align="center">
<a href="https://github.com/richie-havoc/cyberhub"><img src="https://img.shields.io/badge/security-hub-blue?style=for-the-badge&logo=shield" width="200" /><br /></a>
<i>A modern, automated cybersecurity resource hub</i>
<br />
<i>Built with Astro, featuring 458+ curated resources with genuine descriptions</i>
<br />
<b>🌐 <a href="https://cyberhub.vercel.app/">cyberhub.vercel.app</a> | 📦 <a href="https://github.com/richie-havoc/cyberhub"><code>458 Resources</code></a></b> <br />
</p>

## Motive
To create a comprehensive, automatically maintained cybersecurity resource hub.
I did it this way so that I don't need to manually update hundreds of resource descriptions.

<details>
  <summary>About the Developer</summary>

> **Professional Background**<br>
> I'm a cybersecurity enthusiast and full-stack developer passionate about automation, open-source tools, and building systems that work smarter, not harder. This project showcases modern web development practices combined with practical automation for the cybersecurity community.
>
> This resource hub automation reflects my philosophy: why manually maintain hundreds of descriptions when you can build intelligent systems that fetch, validate, and update them automatically? The entire pipeline is designed for maximum efficiency and genuine content accuracy.

</details>

---

## About

The resource content is defined in [`resources.yaml`](/resources.yaml), automatically synced to JSON, and enriched with genuine descriptions fetched directly from each website. A dark/light theme toggle, favorites system, and mobile-friendly interface provide the best user experience.

The system features:
- **Automatic description fetching** from websites using JSDOM and intelligent HTML parsing
- **Smart duplicate detection** handling www/non-www and http/https variations
- **Individual SEO pages** for each resource with Open Graph and Twitter Card meta tags
- **Dynamic sitemap generation** and robots.txt for search engine optimization
- **Mobile filter drawer** with category selection and favorites
- **Hover preview tooltips** on desktop for quick resource insights
- **Theme persistence** using localStorage across sessions

The entire pipeline is optimized for content accuracy and user experience, with automatic handling of failed requests and fallback descriptions to ensure professional presentation.

Why? ...Because why spend hours manually updating resource descriptions, when you could spend hours building an automated system that does it for you, obviously!

---

## Usage

### Option #1 - GitLab
1. Fork the repo
2. Update resources.yaml with your own resources
3. Run `npm run sync` to fetch descriptions automatically
4. Push to GitLab, and deploy to Vercel/Netlify/GitHub Pages

<details><summary>Scripts</summary>

| Script              | Description                                                           | Usage                         |
| :------------------ | :-------------------------------------------------------------------- | :---------------------------: |
| `sync`              | Quick sync from YAML to JSON with automatic description fetching     | `npm run sync`                |
| `fetch-descriptions`| Fetch genuine descriptions for all resources from their websites      | `npm run fetch-descriptions`  |
| `build`             | Build production site with all 459 pages (458 resources + homepage)  | `npm run build`               |
| `dev`               | Start development server at localhost:4321                            | `npm run dev`                 |
| `preview`           | Preview production build locally                                      | `npm run preview`             |

</details>

---

### Option #2 - Local
See the scripts in [`package.json`](/package.json) for all available commands. Or, just run `npm run sync && npm run build` to sync resources and build the site.

1. Clone the repo
2. Update resources.yaml with your own resources
3. Run `npm install` to install dependencies
4. Run `npm run sync` to sync and fetch descriptions
5. Run `npm run build` to build the production site

Or, to run the development server:
1. Follow steps above (clone, edit, install)
2. Run `npm run dev` to start local server
3. Visit `localhost:4321` in your browser

<details><summary>Commands</summary>

- `npm install` - Install dependencies
- `npm run sync` - Sync YAML to JSON with automatic description fetching
- `npm run fetch-descriptions` - Fetch descriptions for all resources
- `npm run build` - Build production site to `./dist/`
- `npm run dev` - Start development server
- `npm run preview` - Preview production build locally
</details>

```mermaid
flowchart LR
    A1([🚀 Start<br><sup>Clone repo & install deps</sup>]) --> A2[✏️ Update <code>resources.yaml</code><br><sub>Add your cybersecurity resources</sub>]
    A2 --> A3[🔄 npm run sync<br><sub>Auto-fetch descriptions from websites</sub>]

    %% PRODUCTION PATH
    A3 --> PROD[🌐 Production Build]
    PROD --> B1[📦 npm run build<br><sub>Generate 459 static pages</sub>]
    B1 --> B2[🚀 Deploy <code>./dist</code><br><sub>Upload to Vercel/Netlify/Pages</sub>]
    B2 --> B3([✅ Live at your domain])

    %% DEVELOPMENT PATH
    A3 --> DEV[💻 Development]
    DEV --> C1[🧪 npm run dev<br><sub>Start dev server at <code>localhost:4321</code></sub>]
    C1 --> C2([🔍 View & edit live in browser])
    
    %% DESCRIPTION UPDATE
    A3 --> DESC[📝 Update Descriptions]
    DESC --> D1[🔍 npm run fetch-descriptions<br><sub>Fetch genuine descriptions for all 458 resources</sub>]
    D1 --> D2([✅ Descriptions updated in <code>resources.json</code>])
```

---

## Editing
Modify resources by editing [`resources.yaml`](/resources.yaml)<br>
If you need to customize components, edit files in [`src/components/`](/src/components/)<br>
To change the page layout, edit [`src/pages/index.astro`](/src/pages/index.astro)<br>
Or to modify styles and theming, edit [`src/styles/global.css`](/src/styles/global.css)<br>
All automation scripts are located in [`src/scripts/`](/src/scripts/)<br>
The description fetching system is in [`src/scripts/fetchDescriptions.js`](/src/scripts/fetchDescriptions.js)<br>

---

## Features

### 🌓 Dark/Light Mode
Persistent theme toggle with smooth transitions and localStorage persistence

### ⭐ Favorites System
Bookmark your favorite resources with localStorage persistence across sessions

### 🔍 Smart Search
Real-time search across titles, descriptions, and categories

### 📱 Mobile Friendly
Responsive design with mobile filter drawer and touch-optimized controls

### 🎯 SEO Optimized
Individual pages for each resource with Open Graph, Twitter Cards, and JSON-LD structured data

### 🚀 Auto-Description Fetching
Automatically fetches genuine descriptions from websites using intelligent HTML parsing

---

## Project Structure

```
/
├── public/             # Static assets (robots.txt)
├── src/
│   ├── components/     # Astro components (ResourceCard, ThemeToggle, etc.)
│   ├── data/          # JSON data files (resources.json)
│   ├── pages/         # Page routes (index, resource/[id], sitemap.xml)
│   ├── scripts/       # Automation scripts (sync, fetch descriptions)
│   └── styles/        # Global styles (dark/light themes)
├── resources.yaml     # Main resource database (YAML)
├── check-progress.sh  # Description fetching progress checker
└── package.json       # Dependencies and scripts
```

---

## Screenshot

<h3 align="center">Desktop 🖥️</h3>
<p align="center"><img width="650" src="https://via.placeholder.com/650x400/1a1b26/58a6ff?text=CyberHub+Desktop+View" alt="Desktop View" /></p>

<h3 align="center">Mobile 📱</h3>
<p align="center"><img width="350" src="https://via.placeholder.com/350x600/1a1b26/58a6ff?text=CyberHub+Mobile+View" alt="Mobile View" /></p>

---

## Tech Stack

- **Framework**: [Astro](https://astro.build/) 5.15.4
- **Styling**: [TailwindCSS](https://tailwindcss.com/) 3.4
- **HTML Parsing**: [JSDOM](https://github.com/jsdom/jsdom) 27.1
- **Data Format**: YAML → JSON
- **Node.js**: v24.11.0 (ES Modules)
- **Deployment**: Vercel / Netlify / GitHub Pages

---

## Contributing

### Pull Requests
Feel free to fork and customize for your own use! This is a personal project, but contributions are welcome.

### Issues
Found a bug or have a suggestion? Open an issue and I'll take a look.

---

## Attribution
This project uses the following open-source libraries:

- [Astro](https://astro.build/)
- [TailwindCSS](https://tailwindcss.com/)
- [JSDOM](https://github.com/jsdom/jsdom)
- [node-fetch](https://github.com/node-fetch/node-fetch)
- [YAML](https://github.com/eemeli/yaml)

---

## License

> _**[CyberHub](https://github.com/richie-havoc/cyberhub)** is licensed under [MIT](https://github.com/richie-havoc/cyberhub/blob/HEAD/LICENSE) © [Havoc](https://havocsec.me) 2025._<br>
> <sup align="right">For information, see <a href="https://tldrlegal.com/license/mit-license">TLDR Legal > MIT</a></sup>

<details>
<summary>Expand License</summary>

```
The MIT License (MIT)
Copyright (c) Havoc <havoc@havocsec.me>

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
  <i>© <a href="https://havocsec.me">Havoc</a> 2025</i><br>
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

