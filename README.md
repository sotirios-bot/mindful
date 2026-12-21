# The Mindful Camp website

Static rebuild of themindfulcamp.com: Astro + Tailwind CSS + TypeScript, deployed on Vercel.
Every page is prerendered to HTML. The only server code is `/api/contact`, a Vercel serverless function that forwards the contact form to Zapier.

## Run it locally

Requires Node 20+.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. The first run copies and resizes `/images` into `src/assets/images/` (about a minute); later runs skip unchanged files.

```bash
npm run build
```

`npm run build` writes the site to `dist/` and the Vercel build output to `.vercel/output/`.

To try the contact form locally, copy `.env.example` to `.env` and set `ZAPIER_WEBHOOK_URL`.

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | Business facts: name, phone, email, WhatsApp, addresses, opening hours, social links, booking URL. Header, footer, Contact page and schema all read from here |
| `src/data/camps.ts` | **Every camp**: name, ages, price, locations, booking link, images, menu text, dates |
| `src/data/nav.ts` | Mega menu, mobile menu and footer link lists (English and Chinese labels) |
| `src/content/pages/<page>.ts` + `<page>.zh.ts` | **Page copy**, English and Chinese, same shape. Edit both when copy changes |
| `src/views/*.astro` | Page layouts, shared by the English route (`src/pages/<page>.astro`) and the Chinese route (`src/pages/zh/<page>.astro`) |
| `src/i18n/` | Language helpers (`getLang`, `lp` for links), interface strings (`ui.ts`), Chinese camps/locations (`data.ts`) |
| `src/data/camps.zh.ts` | Chinese camp names and descriptions (prices and links come from `camps.ts`) |
| `src/content/shared.ts` + `shared.zh.ts` | Copy used on several pages: FAQs, core pillars, schedules, SEL tiles, galleries |
| `src/data/image-names.json` | Descriptive file names for images (generated from alt text, see `npm run names`) |
| `public/files/`, `public/media/` | Camp PDFs, and the sports video |
| `src/components/` | Header (mega menu + mobile drawer), Footer, CampCard, Hero, etc. |
| `src/lib/schema.ts` | JSON-LD (Organization, campuses, Course/Offer, Event, FAQ, Breadcrumbs) |
| `images/` | Original photos. Never served directly and never edited |
| `vercel.json` | 301 redirects from old Wix URLs, cache headers |
| `CHANGES.md` | Copy changes, new copy awaiting approval, redirects, open questions |

## Edit camps, prices and dates

Everything about a camp is in `src/data/camps.ts`. Change it there and the mega menu, camp cards, comparison table, footer and structured data all update.

- **Price:** change `price` (lowest 5-day fee, used in tables and schema) and `priceLines` (the lines shown on cards).
- **Ages:** change `ages` (`{ min, max }`) and `ageLabel`.
- **Booking link:** change `bookingUrl`. The general ClassCard link is `BOOKING_URL` in `site.ts`.
- **Holiday Camps page** (Oct–Dec camps, lunch, FAQs): `src/content/pages/holiday-camps.ts`. Update `lastUpdated` when you change it; the page shows the date and passes it to search engines.
- **FAQs:** `src/content/shared.ts` (`holidayFaqs`, `parentFaqs`, `extraFaqs`). The FAQ schema updates with them.
- **Camp weeks with dates:** add entries to `sessions`. Each one also becomes an `Event` in Google's structured data:

```ts
sessions: [
  { start: '2026-12-07', end: '2026-12-11', location: 'swiss-club', theme: 'City Farmer' },
],
```

## Deploy to Vercel

1. Import the repository in Vercel. The framework preset is detected as **Astro**; leave the build command (`npm run build`) and output settings as they are.
2. In **Project → Settings → Environment Variables**, add `ZAPIER_WEBHOOK_URL` with the URL of your Zapier "Catch Hook" trigger (Webhooks by Zapier → Catch Hook). Add it for Production and Preview. It is read only on the server and never reaches the browser.
3. Deploy. Then check one old URL (e.g. `/team`) redirects to `/about-us#team`, and send a test message from `/contact` to confirm it reaches Zapier.
4. Point the `www.themindfulcamp.com` domain at the project in **Project → Settings → Domains**.

### Contact form → Zapier

The form posts to `/api/contact`, which:
- validates name, email, WhatsApp number, child's age and message
- drops spam silently: a hidden honeypot field, and submissions sent less than 3 seconds after the page loaded
- forwards valid submissions to `ZAPIER_WEBHOOK_URL` as JSON: `name, email, whatsapp, childAge, message, page, submittedAt, source`

In Zapier, use these fields in the next step (e.g. send an email or add a Google Sheets row). If Zapier fails, the visitor sees an error message with the WhatsApp link.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run check:images` | Confirms every image in the brief's image map exists |
| `npm run prepare:images` | Copies/resizes `/images` into `src/assets/images/` under their descriptive names |
| `npm run names` | After adding images or changing alt text: rebuilds once to collect alt text, rewrites `src/data/image-names.json`, re-prepares images. Commit the JSON |
| `npm run check` | Type-checks the project (`astro check`) |

`npm run build` also writes `/llms-full.txt` (the text of every page, for AI assistants) after the build. `/llms.txt` is generated from `camps.ts`.
| `node scripts/build-icons.mjs` | Regenerates `src/data/icons.ts` after adding an icon name |
| `node scripts/torn-frame.mjs > src/assets/torn-frame.svg` | Regenerates the hand-drawn frame |
