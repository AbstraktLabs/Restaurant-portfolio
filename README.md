# 99 Foodies Hub — restaurant portfolio site

A one-page static website for 99 Foodies Hub, a garden restaurant in Khasi Bazar, Kalanki, Kathmandu. Built with Next.js (static export) and Tailwind CSS. No server or database: the booking form writes the booking out as a WhatsApp message for the guest to send.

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
| WhatsApp number for bookings | `src/data/site.ts` → `site.whatsapp` |
| Courtyard photos (the restaurant's own) | `src/assets/` |
| Food photos (stock placeholders) | `src/assets/stock/`, listed in `src/data/photos.ts` |
| Colours, fonts and animations | `src/app/globals.css`, `src/app/layout.tsx` |
| Logo (vector redraw) | `src/components/Logo.tsx` |

## Confirm before going live

The demo uses public listings where they exist and sample content where they don't.

- **Confirmed from public listings:** name, phone (+977 976-1722630), Kalanki location, closing time of 9:30 PM, Facebook page.
- **Needs confirming:** opening time (shown as 10:00 AM; change both `hours` and `opens` in `site.ts`, since the footer's live "Open now" badge reads `opens` and `closes`), the map pin position, the email address.
- **Needs confirming:** that +977 976-1722630 takes WhatsApp messages. If not, change `site.whatsapp` or point the form at a different number.
- **Sample content:** every menu item, dish description and price.
- **Stock photos:** every food photo, and the chiya photo in the red band, comes from Pexels (free licence, credits in `src/assets/stock/CREDITS.md`). They are not the restaurant's food. Replace them with real photos before launch; keep the same file names and nothing else needs to change.

## Structure

```
src/
  app/          layout, page, global styles, favicon
  assets/       courtyard photos (cropped from the original); stock/ holds placeholder food photos
  components/   one file per section: Hero, Features, Dishes, Courtyard, Menu, Statement,
                Booking, Gallery, Visit, Footer (with LightSign and OpenStatus)
  data/         site.ts (all editable text), photos.ts (photo list), bulbs.ts (hero light positions)
```
