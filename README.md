<div align="center">

```text
███████╗███████╗███╗   ██╗ ██████╗ ███████╗ ██████╗ ██╗     ██╗ ██████╗
╚══███╔╝██╔════╝████╗  ██║██╔═══██╗██╔════╝██╔═══██╗██║     ██║██╔═══██╗
  ███╔╝ █████╗  ██╔██╗ ██║██║   ██║█████╗  ██║   ██║██║     ██║██║   ██║
 ███╔╝  ██╔══╝  ██║╚██╗██║██║   ██║██╔══╝  ██║   ██║██║     ██║██║   ██║
███████╗███████╗██║ ╚████║╚██████╔╝██║     ╚██████╔╝███████╗██║╚██████╔╝
╚══════╝╚══════╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝
```

### Personal Portfolio of **Somnath Singh** · AI & Data Science Student at **IIT Jodhpur (IITJ)**

[![Live Site](https://img.shields.io/badge/Live-www.somnath.online-c96bff?style=for-the-badge&logo=vercel&logoColor=white)](https://www.somnath.online/)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-4.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.182-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE.md)

<br />

<a href="https://www.somnath.online/">
  <img src="./public/og-image.png" alt="Somnath Singh — AI & Data Science Student at IIT Jodhpur (IITJ)" width="820" />
</a>

<br />

[Live Portfolio](https://www.somnath.online/) · [Projects](#-featured-projects) · [API Reference](#-api-reference) · [SEO / GEO / AEO](#-seo-geo--aeo-architecture) · [Local Setup](#-local-development) · [Connect](#-connect)

</div>

---

## Overview

**Zenofolio** (`www.somnath.online`) is the interactive personal portfolio and bio website of **Somnath Singh**, an AI & Data Science student at **IIT Jodhpur (IITJ)** focused on intelligent systems, IoT-based projects, applied machine learning, API development, and ethical cybersecurity practices.

It pairs high-craft visual design (3D WebGL shaders, glassmorphism, GSAP motion, and ambient canvas effects) with data-driven content (`public/assets/profile.json`), Vercel serverless APIs, WebP asset optimization, and full **SEO / GEO / AEO** crawlability for both traditional and AI search engines.

---

## Architecture

```mermaid
flowchart LR
    U["Visitor / Search & AI Crawlers"] --> V["Vercel Edge CDN + Headers (vercel.json)"]
    V --> HTML["index.html (Static Prerender + @graph JSON-LD)"]
    V --> META["/robots.txt · /sitemap.xml · /llms.txt · /site.webmanifest"]
    HTML --> SPA["React 18 + Vite SPA"]

    SPA --> P["/assets/profile.json (Profile, Projects, Journey, Skills)"]
    SPA --> NV["/neural/index.html (Lazy 3D Neural Vis iframe)"]
    SPA --> API1["GET /api/tech-news (Serverless / Vite Middleware)"]
    API1 --> GN["GNews API v4"]
    API1 -. "Offline / error fallback" .-> MOCK["Client-side Mock Articles"]

    SPA --> CF["Contact Form (Contact.jsx)"]
    CF --> FS["FormSubmit AJAX"]
    API2["POST /api/send (Serverless Proxy)"] --> FS
```

---

## Visual Craft & Interactive Features

| Feature | Craft & Implementation |
| --- | --- |
| **3D Tilt Hero Card** | Pointer-reactive 3D perspective card (`preserve-3d`) with GSAP elastic reset, glitch `<h1>` animation, animated WebP avatar (`profile.webp`), and glowing social icons ([`Hero.jsx`](./src/components/Hero.jsx)). |
| **Space Teleport Navigation** | Fixed sci-fi navigation bar with a quantum-glitch scanline transition sequence and direct tab jumping into the Journey timeline ([`SpaceTeleportNav.jsx`](./src/components/SpaceTeleportNav.jsx)). |
| **Interactive WebGL Tubes Cursor** | 3D glowing tube trails responding to pointer movement and click color randomization via `src/lib/tubes.js` — code-split with `React.lazy` and loaded **only** on fine-pointer devices (`(pointer: fine)`) ([`Cursor.jsx`](./src/components/Cursor.jsx)). |
| **Ambient Snowfall Canvas** | Hardware-friendly 2D canvas snow overlay with rotation, drift, subtle white glow, and reduced mobile particle density ([`Snow.jsx`](./src/components/Snow.jsx)). |
| **Featured Projects Showcase** | Category-filtered grid (`All`, `Web`, `Security`, `IoT`, `AI`), featured badge, lazy-decoded WebP previews, show more/less toggle, and GSAP `ScrollTrigger` entrances ([`Projects.jsx`](./src/components/Projects.jsx)). |
| **Journey Timeline** | Tabbed showcase for **Achievements**, **Certifications**, and **Experience** with animated SVG radio buttons and card entrance transitions ([`Journey.jsx`](./src/components/Journey.jsx)). |
| **3D Neural Network Visualization** | Embedded interactive visualization loaded lazily via iframe (`public/neural/index.html`, marked `noindex, follow` so it isn't indexed separately). |
| **Neural Tech News Stream** | Live tech/AI/cybersecurity/programming news feed backed by `/api/tech-news`, keyword search, refresh control, and automatic fallback mock articles ([`NeuralTechNews.jsx`](./src/components/NeuralTechNews.jsx)). |
| **Skills & Technologies Grid** | Data-driven icon grid synced from `profile.json` ([`Skills.jsx`](./src/components/Skills.jsx)). |
| **Floating Music Player** | Collapsible glassmorphic audio bar with cover art, play/pause, persistent `localStorage` volume control, and lazy-loaded album cover ([`MusicPlayer.jsx`](./src/components/MusicPlayer.jsx)). |
| **3D Bloom Contact Card** | Custom GLSL shaders (noise, cylinder, flame) + Three.js `EffectComposer` and `UnrealBloomPass`, lazy-loaded via `IntersectionObserver` (`rootMargin: 200px`) only when scrolling near `#contact` ([`Contact.jsx`](./src/components/Contact.jsx), [`ContactBackground.jsx`](./src/components/ContactBackground.jsx)). |

---

## Featured Projects

All project entries are driven dynamically from [`public/assets/profile.json`](./public/assets/profile.json) and statically mirrored in `index.html` and `/llms.txt`:

| Project | Category | Summary | Link |
| --- | --- | --- | --- |
| **FALCONS – SimVerse Simulation** *(Featured)* | Web | Interactive 3D Digital Twin Global Water Pollution Impact Simulator. | [Live](https://falcons7.netlify.app/) |
| **Resistor Pro -v1.9. -zeno** | Web | Forward/reverse resistor color-code calculator supporting 4, 5, and 6-band resistors with live previews, favorites, and exports. | [Live](https://resistor-calculator-v1-9.vercel.app/) |
| **AtmoDash – Weather & AQI** | Web | Real-time weather and air quality dashboard powered by live APIs. | [Live](https://atmodash-zeno-som.netlify.app) |
| **PROJECT CIPHER: Enhanced clue ZENO** | Security | Interactive cryptography challenge platform covering Caesar Cipher, RSA, and hash cracking puzzles. | [Live](https://preeminent-zabaione-c0ba6e.netlify.app) |
| **Smart Waste IoT** | IoT | Sensor-based smart waste monitoring system. | [GitHub](https://github.com/ZenoSom/smart-waste-web--under-dev) |
| **AI Material Classifier** | AI | AI model to classify biodegradable vs non-biodegradable waste. | — |
| **Solar Intelligence Tracker** | IoT | Real-time LDR-based Arduino system with IoT control enabling 180°–360° sun-aligned rotation. | — |
| **ESP muradar / jammer” + Blue Py / GSM** | Security | Academic ESP-based study on wireless interference concepts (not publicly documented due to misuse/regulatory constraints). | — |
| **NodeLink Console + SerialX** | Security | Unified web interface for serial communication and live data exchange with IoT modules. | — |
| **IntelliSafe Transport System (Smart Road System)** | IoT | Multidisciplinary safety system combining AI, Arduino, IoT, automated bridge control, and hydraulics-based railway mechanisms. 1st Prize-Winner. | — |
| **ESP RF Vulnerability Analysis** | Security | Academic ESP-based study on wireless interference concepts (not publicly documented due to misuse/regulatory constraints). | — |

---

## API Reference

Both endpoints live in [`api/`](./api) as Vercel Serverless Functions. During local development, `vite.config.js` mirrors `/api/tech-news` via a Vite dev-server middleware.

### 1. `GET /api/tech-news`

Source: [`api/tech-news.js`](./api/tech-news.js) · Local dev mirror: [`vite.config.js`](./vite.config.js)

Proxies English tech news searches from the **GNews API v4** (`max=6`, `lang=en`) so the API key stays server-side.

**Query Parameters**

| Param | Type | Required | Description |
| --- | --- | --- | --- |
| `q` | `string` | No | Keyword search query (takes priority over `category`). |
| `category` | `string` | No | Topic/category keyword (e.g. `technology`, `ai`, `cybersecurity`, `programming`). Defaults to `technology`. |

**Example Request**

```bash
curl "https://www.somnath.online/api/tech-news?category=ai"
```

**Success Response — `200 OK`**

```json
{
  "articles": [
    {
      "title": "Article headline",
      "description": "Short summary snippet...",
      "image": "https://...",
      "url": "https://...",
      "source": "Publisher Name",
      "publishedAt": "2026-12-21T00:00:00Z"
    }
  ]
}
```

**Error Responses**

| Status | Payload | Reason |
| --- | --- | --- |
| `405` | `{ "error": "Method Not Allowed" }` | Non-`GET` request (production serverless handler). |
| `500` | `{ "error": "API Configuration Error" }` | `GNEWS_API_KEY` is missing on the server (`API Key missing in .env` in local Vite middleware). |
| `500` | `{ "error": "Failed to fetch news" }` | Upstream GNews error or network failure (`Failed to fetch news locally` in Vite middleware). |

> **Client fallback:** If `/api/tech-news` fails or returns no articles, [`NeuralTechNews.jsx`](./src/components/NeuralTechNews.jsx) gracefully falls back to curated client-side mock articles so the section never renders broken.

---

### 2. `POST /api/send`

Source: [`api/send.js`](./api/send.js)

Serverless contact form relay that accepts submission fields and forwards them to FormSubmit (`singhsomnath2006@gmail.com`).

**Request Body (`application/json` or parsed `req.body`)**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Sender's name. |
| `email` | `string` | Yes | Sender's email address. |
| `reason` | `string` | Yes | Contact reason (e.g. `Project Inquiry`, `Collaboration`, `Help Needed`, `Just Saying Hi`). |
| `message` | `string` | Yes | Message body. |

**Example Request**

```bash
curl -X POST "https://www.somnath.online/api/send" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "reason": "Collaboration",
    "message": "Interested in collaborating on an IoT + ML project."
  }'
```

**Responses**

| Status | Payload | Reason |
| --- | --- | --- |
| `200` | `{ "success": true }` | Forwarded to FormSubmit. |
| `405` | `{ "success": false }` | Non-`POST` request. |
| `500` | `{ "success": false }` | Relay error or network failure. |

> **Note:** [`Contact.jsx`](./src/components/Contact.jsx) currently submits directly to `https://formsubmit.co/ajax/singhsomnath2006@gmail.com`. The `/api/send` route is ready to be swapped to `/api/send` or a transactional email provider such as **Resend** (`RESEND_API_KEY` stored only in Vercel Environment Variables).

---

## SEO, GEO & AEO Architecture

Designed to be read cleanly by traditional search engines (Google, Bing), generative AI search engines (ChatGPT Search, Perplexity, Claude Search, Google AI Overviews), and non-JS HTTP fetchers:

- **Crawlable initial HTML ([`index.html`](./index.html))**: Full semantic content (name, IIT Jodhpur / IITJ bio, profile links, all 11 projects, achievements, certifications, experience, skills, and technologies) is prerendered directly inside `<div id="root">` with matching dark `#000` / `#fff` styling — React seamlessly replaces it on mount with zero visual change and no cloaking.
- **Tuned metadata**: 55-character `<title>` (`Somnath Singh | AI & Data Science at IIT Jodhpur (IITJ)`), 153-character `<meta name="description">`, canonical URL (`https://www.somnath.online/`), `max-image-preview:large, max-snippet:-1`, Open Graph (`og:type="profile"`), and Twitter Card (`summary_large_image`).
- **Branded social preview**: Custom 1200×630 [`public/og-image.png`](./public/og-image.png) + [`public/site.webmanifest`](./public/site.webmanifest).
- **Rich `@graph` JSON-LD**: `WebSite`, `ProfilePage` (with `SpeakableSpecification` targeting `h1`, `#title`, `#bio`), `Person` (`alternateName: "ZenoSom"`, `affiliation: IIT Jodhpur / IITJ`, `knowsAbout`, `award`, `email`, `sameAs`), and `ItemList` of 11 `CreativeWork` projects — strictly matching visible page content.
- **AI crawler & discovery files**:
  - [`/llms.txt`](./public/llms.txt) — concise Markdown dossier for LLMs summarizing bio, projects, journey, skills, and links.
  - [`/robots.txt`](./public/robots.txt) — explicitly allows `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude-SearchBot`, `Claude-User`, `ClaudeBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Googlebot`, and `Bingbot`, plus the `Sitemap:` pointer.
  - [`/sitemap.xml`](./public/sitemap.xml) — canonical XML sitemap.
  - [`public/neural/index.html`](./public/neural/index.html) — tagged `noindex, follow` to avoid indexing an embedded iframe as a standalone page.
- **Edge headers ([`vercel.json`](./vercel.json))**: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, UTF-8 `text/plain` headers on `/llms.txt`, and immutable caching on `/assets/icons/*`.

---

## Performance Engineering

- **WebP image pipeline**: Active image assets in `public/assets/icons/` were converted to WebP (originals preserved alongside them), cutting total referenced image payload from **25.09 MB → 1.59 MB (93.7% smaller)** — including `profile.gif` (3,802 KB → 786 KB animated WebP), `cover.png` (5,112 KB → 51 KB), `atmodash.png` (3,463 KB → 49 KB), and `1766151189703.jpg` (5,328 KB → 80 KB).
- **Bundle splitting**:
  - `Cursor.jsx` (786 KB `src/lib/tubes.js`) is lazy-loaded via `React.lazy` and gated to `(pointer: fine)` devices.
  - `ContactBackground.jsx` (`three` + `EffectComposer` + `UnrealBloomPass` + `OrbitControls`) is lazy-loaded via `IntersectionObserver` when scrolling near `#contact`.
- **Non-blocking media & fonts**: `IBM Plex Mono` loaded via `<link rel="stylesheet">` with `preconnect` hints (instead of render-blocking CSS `@import`), `loading="lazy"` + `decoding="async"` on project/music images, `loading="lazy"` on the neural visualization iframe, explicit image dimensions on hero/social images to reduce CLS, and browser-cacheable `profile.json`.

---

## Project Structure

```text
zeno-portfolio--proto/
├── api/
│   ├── send.js                   # POST /api/send contact relay (FormSubmit)
│   └── tech-news.js              # GET  /api/tech-news GNews v4 proxy
├── public/
│   ├── assets/
│   │   ├── icons/                # WebP-optimized + original icons/project previews
│   │   ├── profile.json          # Single source of truth for bio, projects, journey & skills
│   │   └── track.mp3             # Audio track for the music player
│   ├── neural/
│   │   └── index.html            # Embedded 3D neural network visualization (noindex)
│   ├── intro-bg.png
│   ├── llms.txt                  # LLM-friendly site summary
│   ├── logo.png                  # Favicon & avatar logo
│   ├── og-image.png              # 1200x630 Open Graph / Twitter Card banner
│   ├── robots.txt                # Search + AI crawler directives
│   ├── site.webmanifest          # Web app manifest
│   └── sitemap.xml               # Canonical XML sitemap
├── src/
│   ├── components/
│   │   ├── Contact.jsx           # Contact form & lazy WebGL card wrapper
│   │   ├── ContactBackground.jsx # Three.js + GLSL shaders + UnrealBloomPass
│   │   ├── Cursor.jsx            # Lazy-loaded WebGL tubes cursor (desktop/fine pointer)
│   │   ├── ElectricBorder.jsx    # Decorative border component
│   │   ├── Hero.jsx              # 3D tilt hero card, glitch H1, socials
│   │   ├── Journey.jsx           # Tabbed Achievements / Certifications / Experience
│   │   ├── MusicPlayer.jsx       # Floating audio player with localStorage volume
│   │   ├── NeuralNewsCard.jsx    # News article card
│   │   ├── NeuralNewsFilter.jsx  # News category tabs, search & refresh bar
│   │   ├── NeuralTechNews.jsx    # Tech news stream + fallback mock articles
│   │   ├── Projects.jsx          # Filterable project cards + GSAP ScrollTrigger
│   │   ├── SakuraFooter.jsx      # Sakura petal canvas component
│   │   ├── Skills.jsx            # Skills & technologies icon grid
│   │   ├── Snow.jsx              # Ambient snowfall canvas overlay
│   │   └── SpaceTeleportNav.jsx  # Glitch-transition section navigator
│   ├── hooks/
│   │   └── useProfile.js         # Fetches /assets/profile.json
│   ├── lib/
│   │   └── tubes.js              # Bundled WebGL tubes cursor library
│   ├── App.jsx                   # Root layout, lazy loading, back-to-top
│   ├── main.jsx                  # React entrypoint
│   └── styles.css                # Glassmorphism, glitch effects & responsive styles
├── _legacy/                      # Earlier non-React prototype
├── index.html                    # Static crawlable shell + SEO/GEO/AEO metadata
├── package.json
├── vercel.json                   # Security, /llms.txt & caching headers
├── vite.config.js                # Vite config + local /api/tech-news middleware
└── LICENSE.md                    # MIT License
```

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React `18.2`, Vite `4.4`, Vanilla CSS3 (glassmorphism, responsive `@media` queries) |
| **3D & Motion** | Three.js `0.182` (custom GLSL shaders, `EffectComposer`, `UnrealBloomPass`, `OrbitControls`), GSAP `3.12` (`ScrollTrigger`, `ScrollToPlugin`, `EasePack`), HTML5 2D Canvas, `p5` / `react-p5` |
| **APIs & Serverless** | Vercel Serverless Functions (`api/tech-news.js`, `api/send.js`), GNews API v4, FormSubmit |
| **Tooling** | ESLint `8.45` (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |
| **Hosting & SEO** | Vercel (`www.somnath.online`), JSON-LD `@graph`, `llms.txt`, `robots.txt`, `sitemap.xml` |

---

## Local Development

### Prerequisites

- **Node.js** 18+ and **npm**
- A **GNews API** key (optional — if omitted, the Tech News section falls back to built-in mock articles)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/ZenoSom/zeno-portfolio--proto.git
cd zeno-portfolio--proto

# 2. Install dependencies
npm install

# 3. Configure environment variables (create .env — never commit real keys)
echo "GNEWS_API_KEY=your_gnews_api_key_here" > .env

# 4. Start the development server (includes local /api/tech-news middleware)
npm run dev
```

### Available Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts Vite dev server with local `/api/tech-news` middleware. |
| `npm run build` | Builds production assets into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint across the codebase. |

### Environment Variables

| Variable | Used In | Purpose |
| --- | --- | --- |
| `GNEWS_API_KEY` | `api/tech-news.js`, `vite.config.js` | Authenticates requests to GNews API v4 for live tech news. |

> **Security note:** Add `.env` to `.gitignore` and store production keys (such as `GNEWS_API_KEY`, or `RESEND_API_KEY` if you switch `/api/send` to Resend) exclusively inside **Vercel → Project Settings → Environment Variables**.

---

## Deployment

Connected to **Vercel** on branch `main`:

1. Push commits to `main` — Vercel runs `vite build`, publishes `dist/` plus static files from `public/`, deploys `api/*.js` as serverless functions, and applies [`vercel.json`](./vercel.json) headers.
2. Live endpoints:
   - **Site:** `https://www.somnath.online/`
   - **Tech News API:** `https://www.somnath.online/api/tech-news?category=ai`
   - **Contact Relay:** `https://www.somnath.online/api/send` (`POST`)
   - **LLMs Summary:** `https://www.somnath.online/llms.txt`
   - **Sitemap:** `https://www.somnath.online/sitemap.xml`
   - **Robots:** `https://www.somnath.online/robots.txt`

---

## Updating Content

Most site content lives in a single file: [`public/assets/profile.json`](./public/assets/profile.json).
When updating your bio, projects, journey items, or skills, mirror the updated text in [`index.html`](./index.html) (prerendered HTML + JSON-LD) and [`public/llms.txt`](./public/llms.txt) so search engines and AI crawlers stay in sync.

---

## Connect

- **Website:** [www.somnath.online](https://www.somnath.online/)
- **LinkedIn:** [linkedin.com/in/somnath-singh-zeno2006](https://www.linkedin.com/in/somnath-singh-zeno2006/)
- **GitHub:** [github.com/ZenoSom](https://github.com/ZenoSom)
- **Instagram:** [instagram.com/hackthesingh](https://www.instagram.com/hackthesingh/)
- **Email:** [singhsomnath2006@gmail.com](mailto:singhsomnath2006@gmail.com?subject=Portfolio%20Contact)

---

## License

Licensed under the **MIT License** — see [`LICENSE.md`](./LICENSE.md) for details.

<div align="center">
  <sub>Built by Somnath Singh · AI & Data Science Student, IIT Jodhpur (IITJ)</sub>
</div>
