# 99 Foodies Hub — restaurant portfolio site

A one-page static website for 99 Foodies Hub, a garden restaurant in Khasi Bazar, Kalanki, Kathmandu. Built with Next.js (static export) and Tailwind CSS. No server, database or forms.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build the static site

```bash
npm run build
```

The finished site is written to `out/`. Upload that folder to any static host (Vercel, Netlify, Cloudflare Pages, cPanel, an S3 bucket).

For a sub-path such as GitHub Pages (`https://<user>.github.io/Restaurant-portfolio/`), build with the base path set:

```bash
NEXT_PUBLIC_BASE_PATH=/Restaurant-portfolio npm run build
```

## Edit the content

| What | Where |
| --- | --- |
| Phone, email, address, hours, map pin, Facebook link | `src/data/site.ts` → `site` |
| Signature dishes (the four cards) | `src/data/site.ts` → `signatureDishes` |
| Full menu and prices (NPR) | `src/data/site.ts` → `menu` |
| Courtyard photos | `src/assets/` |
| Colours and animations | `src/app/globals.css` |
| Logo (vector redraw) | `src/components/Logo.tsx` |

## Confirm before going live

The demo uses public listings where they exist and sample content where they don't.

- **Confirmed from public listings:** name, phone (+977 976-1722630), Kalanki location, closing time of 9:30 PM, Facebook page.
- **Needs confirming:** opening time (shown as 10:00 AM; change both `hours` and `opens` in `site.ts`, since the footer's live "Open now" badge reads `opens` and `closes`), the map pin position, the email address.
- **Sample content:** every menu item, dish description and price.

## Structure

```
src/
  app/          layout, page, global styles, favicon
  assets/       courtyard photos (cropped from the original)
  components/   one file per section: Hero, About, Dishes, Menu, Evenings, Visit, Footer
  data/         site.ts (all editable text), bulbs.ts (light positions for the hero)
```
