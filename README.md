# Abdul Javaz T — Portfolio

Personal portfolio for **Abdul Javaz T**, Flutter Developer in Bengaluru.
A single, fully static page built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Highlights

- **Fast:** every route is prerendered at build time. Only three tiny client components ship (header, motion effects, copy-email button), fonts are self-hosted via `next/font`, the app mockups are drawn in CSS, and the one photo is served by `next/image` (AVIF/WebP, responsive sizes, blur-up placeholder).
- **SEO-ready:** title template, meta description, canonical URL, Open Graph and Twitter cards with a build-time social image that includes the photo, JSON-LD (`WebSite`, `ProfilePage`, `Person`, `ImageObject`), an image sitemap, `robots.txt`, a web manifest, and favicons and app icons made from the photo.
- **Accessible:** semantic landmarks and headings, skip link, keyboard-friendly mobile menu, WCAG AA contrast, and `prefers-reduced-motion` support. Content stays visible with JavaScript disabled.
- **Motion:** staggered hero entrance, scroll reveals, a pointer-following glow on cards, a scroll-progress bar driven by CSS scroll timelines, an animated face-scan mockup and a tech marquee.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Editing content

All copy lives in one typed file, so updating the portfolio never means touching layout code:

| What                                                         | Where              |
| ------------------------------------------------------------ | ------------------ |
| Experience, projects, skills, education, stats, nav          | `lib/content.ts`   |
| Name, SEO title/description, keywords, contact links, résumé | `lib/site.ts`      |
| Résumé PDF                                                   | `public/Abdul_Javaz_T_Resume.pdf` |

Wrap a phrase in `**double asterisks**` inside `lib/content.ts` to emphasise it.
When content changes, bump `site.lastUpdated` so the sitemap and structured data stay fresh.

## Project structure

```
app/
  layout.tsx            fonts, global metadata, viewport
  page.tsx              page composition + JSON-LD
  globals.css           Tailwind v4 theme tokens, motion system
  opengraph-image.tsx   build-time social card (also used for Twitter)
  sitemap.ts, robots.ts, manifest.ts, favicon.ico, icon.png, apple-icon.png, not-found.tsx
components/
  hero, about, services, experience, projects, skills, education, contact …
  mockups/              CSS-drawn app illustrations (InfraPulse, Spacez, Savingz)
  client-effects.tsx    scroll reveal + card spotlight (single client island)
lib/
  content.ts, site.ts, utils.ts, og-assets.ts
assets/                 the photo (page + social card) and, in og/, OFL fonts for the social card
public/icons/           web-manifest icons
scripts/make-icons.py   regenerates every icon from the photo
```

## Icons and social images

| Where it shows                         | File                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| Browser tab, Google results            | `app/favicon.ico` (16/32/48), `app/icon.png` (96)           |
| iPhone / iPad home screen              | `app/apple-icon.png` (180)                                  |
| Android / installed app                | `public/icons/icon-192.png`, `icon-512.png`, `maskable-512.png` |
| WhatsApp, LinkedIn, Slack, X previews  | `app/opengraph-image.tsx` (1200×630, rendered at build time) |

All icons come from the same photo. To change it, run `python3 scripts/make-icons.py path/to/photo.jpg .`
(needs Pillow) and replace `assets/abdul-javaz-t-flutter-developer.jpg` and `assets/abdul-javaz-t.jpg`.

## Deploying

Deploy on **Vercel** by importing the GitHub repository. No configuration is needed, and the production
URL is detected automatically for canonical links, Open Graph tags and the sitemap.

On any other host, or with a custom domain, set the site URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

After the first deploy, submit `https://your-domain.com/sitemap.xml` in Google Search Console.
