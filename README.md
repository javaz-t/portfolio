# Abdul Javaz T — Portfolio

Personal portfolio for **Abdul Javaz T**, Flutter Developer in Bengaluru.
A single, fully static page built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Highlights

- **Fast:** every route is prerendered at build time. Only three tiny client components ship (header, motion effects, copy-email button), fonts are self-hosted via `next/font`, and there are no image requests: the app mockups are drawn in CSS.
- **SEO-ready:** title template, meta description, canonical URL, Open Graph and Twitter cards, build-time social image, JSON-LD (`WebSite`, `ProfilePage`, `Person`), `sitemap.xml`, `robots.txt` and web manifest.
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
  sitemap.ts, robots.ts, manifest.ts, icon.svg, apple-icon.tsx, not-found.tsx
components/
  hero, about, services, experience, projects, skills, education, contact …
  mockups/              CSS-drawn app illustrations (InfraPulse, Spacez, Savingz)
  client-effects.tsx    scroll reveal + card spotlight (single client island)
lib/
  content.ts, site.ts, utils.ts, og-fonts.ts
assets/og/              OFL fonts used only for generating social images
```

## Deploying

Deploy on **Vercel** by importing the GitHub repository. No configuration is needed, and the production
URL is detected automatically for canonical links, Open Graph tags and the sitemap.

On any other host, or with a custom domain, set the site URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

After the first deploy, submit `https://your-domain.com/sitemap.xml` in Google Search Console.
