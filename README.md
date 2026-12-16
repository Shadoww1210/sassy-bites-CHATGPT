# The Tiwari Store

A responsive multi-page restaurant website for The Tiwari Store, a pizza and fast-food brand in Raipur, Chhattisgarh.

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Custom responsive CSS
- Browser localStorage cart
- WhatsApp order hand-off

## Pages

- `/` — Home / brand introduction
- `/menu` — Full menu
- `/pizzas` — Pizza collection
- `/beverages` — Cold drinks
- `/about` — Brand story
- `/contact` — Contact and location information
- `/cart` — Cart and WhatsApp order hand-off

## Project structure

```
app/
  about/page.tsx
  beverages/page.tsx
  cart/page.tsx
  contact/page.tsx
  menu/page.tsx
  pizzas/page.tsx
  data.ts
  globals.css
  layout.tsx
  page.tsx
  site.tsx
next.config.ts
package.json
tsconfig.json
```

## Run locally

Requirements: Node.js 20 or 22 and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create a production build with `npm run build`.

## Before accepting real orders

The menu/prices, shop timings, address, social profiles, approved food photography, and WhatsApp business number must be confirmed by the owner. Current sample menu details and the WhatsApp number in the source are placeholders and should be replaced before launch.