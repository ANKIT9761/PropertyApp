# Rawat Properties — Bilingual Real Estate Website

Static bilingual (English / Hindi) website for **Rawat Properties (Regd.)**, a real estate agency in Burari, Delhi.

## Features

- English and Hindi with locale routing (`/en`, `/hi`)
- Property listings with client-side filters (type, sale/rent)
- Property photo gallery with fullscreen slideshow lightbox
- Property detail pages with WhatsApp and call buttons
- About and Contact pages with Google Maps embed
- Fully static — no database or server required

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en`.

## Build for Production

```bash
npm run build
```

This generates a static site in the `out/` folder.

## Deploy to Netlify or Vercel (via GitHub)

Connect your GitHub repo — both platforms pick up settings from the config files in this project:

| Platform | Config file | Build command | Publish directory |
|----------|-------------|---------------|-------------------|
| Netlify | [`netlify.toml`](netlify.toml) | `npm run build` | `out` |
| Vercel | [`vercel.json`](vercel.json) | `npm run build` | `out` |

Both redirect `/` → `/en/` automatically.

**Important:** Push all project files to GitHub before deploying. Netlify/Vercel only build what is in the repo.

## Adding or Updating Properties

Edit [`src/data/properties.json`](src/data/properties.json). Each property needs:

| Field | Description |
|-------|-------------|
| `id` | URL slug (e.g. `3bhk-flat-burari`) |
| `titleEn` / `titleHi` | Title in English and Hindi |
| `descriptionEn` / `descriptionHi` | Description in both languages |
| `propertyType` | `PLOT`, `FLAT`, `SHOP`, `GODOWN`, `AGRICULTURAL`, or `COMMERCIAL` |
| `listingType` | `SALE` or `RENT` |
| `price` | Number (INR; monthly for rent) |
| `area` | e.g. `"1200 sq ft"` |
| `location` | e.g. `"Burari, Delhi"` |
| `images` | Array of paths under `public/` (e.g. `"/properties/photo.jpg"`) |
| `featured` | `true` to show on homepage |

Add images to `public/properties/`, then rebuild and redeploy.

## Adding Gallery Photos

The photo gallery lives at `/en/gallery` and `/hi/gallery`.

1. Add JPEG files to [`public/gallery/`](public/gallery/)
2. Add an entry to [`src/data/gallery.json`](src/data/gallery.json):

| Field | Description |
|-------|-------------|
| `id` | Unique ID (e.g. `photo-11`) |
| `src` | Path under public (e.g. `"/gallery/11.jpeg"`) |
| `titleEn` / `titleHi` | Caption shown in slideshow |
| `altEn` / `altHi` | Accessibility alt text |

3. Rebuild and redeploy

Visitors can click any thumbnail to open a fullscreen slideshow with arrow keys, swipe, and prev/next buttons.

## Updating Business Info

Edit [`src/data/business.ts`](src/data/business.ts) for phone numbers, address, and WhatsApp.

## Updating UI Text

Edit [`messages/en.json`](messages/en.json) and [`messages/hi.json`](messages/hi.json) for navigation labels, page copy, and buttons.

## Contact (from business card)

- **Owner:** D.S. Rawat
- **Phone:** 9810873604, 8448026434
- **Address:** Gali No. 17, A/2-Block, West Sant Nagar, Near Hanuman Mandir, Burari, Delhi-110084

## SEO & Google Discoverability

The site is configured for local search terms like **Rawat Properties**, **Rawat Properties Burari**, and **properties in Burari**.

### What is included in the code

- Per-page titles, descriptions, and keywords (English + Hindi)
- Canonical URLs and hreflang alternates (`/en`, `/hi`)
- Open Graph / Twitter cards with default preview image (`public/og-image.jpg`)
- `sitemap.xml` and `robots.txt` (generated at build time)
- JSON-LD structured data (`RealEstateAgent` / `LocalBusiness`) on home and contact pages

After deploy, verify:

- [https://rawatproperties.in/sitemap.xml](https://rawatproperties.in/sitemap.xml)
- [https://rawatproperties.in/robots.txt](https://rawatproperties.in/robots.txt)

### Domain setup (Netlify / Vercel)

1. Add **rawatproperties.in** as a custom domain in your hosting dashboard
2. Point DNS to Netlify or Vercel (A/CNAME records as instructed by the host)
3. Enable HTTPS
4. Set **rawatproperties.in** as the primary domain (redirect `www` and any `*.netlify.app` / `*.vercel.app` URLs to it)

### Google Search Console (required)

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: `https://rawatproperties.in`
3. Verify ownership (HTML tag, DNS, or file upload)
4. Submit sitemap: `https://rawatproperties.in/sitemap.xml`
5. Request indexing for the homepage (`/en`) and properties page (`/en/properties`)

### Google Business Profile (critical for local/map results)

1. Create or claim a listing for **Rawat Properties** at the Burari office address
2. Add phone numbers, business hours (Mon–Sat 10:00–19:00), website URL, and photos from the gallery
3. Set category: **Real Estate Agency**
4. Keep name, address, and phone (NAP) consistent with the website

This is the main driver for appearing in Google Maps and the local "map pack" for searches like "properties in Burari".

### Bing Webmaster Tools (optional)

Submit the same sitemap at [bing.com/webmasters](https://www.bing.com/webmasters).

### Expected timeline

| Action | When results may appear |
|--------|-------------------------|
| Deploy SEO changes + submit sitemap | 1–2 weeks for indexing |
| Google Business Profile verified | 2–4 weeks for local/map results |
| Consistent NAP across the web | Helps long-term local trust |

## Tech Stack

- Next.js 16 (App Router, static export)
- TypeScript
- Tailwind CSS
- next-intl
