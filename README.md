# Hadiya Gifts UAE

A gift boutique website for birthday gifts, flowers, cakes, hampers and personalised presents, with delivery across Dubai, Sharjah and every Emirate.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**. Every page is statically generated, which keeps it fast and search-friendly.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, occasions, bestsellers, story, cities, FAQ |
| `/gifts` | Full collection with category / same-day / price filters |
| `/gifts/[slug]` | Gift detail with WhatsApp ordering and `Product` schema |
| `/occasions`, `/occasions/[slug]` | Birthday, anniversary, Eid & Ramadan, new baby, thank you, graduation |
| `/delivery`, `/delivery/[city]` | Local SEO pages for Dubai, Sharjah, Abu Dhabi, Ajman, RAK, UAQ, Fujairah, Al Ain |
| `/about`, `/contact` | Story and contact |

## SEO already in place

- Unique titles, descriptions and canonical URLs per page
- `sitemap.xml`, `robots.txt`, web manifest, generated Open Graph image
- JSON-LD: `Store` (LocalBusiness), `Product`, `FAQPage`, `BreadcrumbList`, `ItemList`, `Service`
- `lang="en-AE"`, semantic headings, accessible navigation

## Configure before launch

Set these in Vercel → Project → Settings → Environment Variables (or edit `src/lib/site.ts`):

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.ae` |
| `NEXT_PUBLIC_API_URL` | `https://gift.stride-events.net` (defaults to localhost in development) |
| `NEXT_PUBLIC_WHATSAPP` | `9715XXXXXXXX` (no `+` or spaces) |
| `NEXT_PUBLIC_PHONE_DISPLAY` | `+971 5X XXX XXXX` |
| `NEXT_PUBLIC_EMAIL` | `hello@yourdomain.ae` |

Gifts, prices, occasions and delivery cities live in `src/lib/data.ts`. Product artwork is illustrated SVG for now; swap in real photography with `next/image` when ready.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Import the GitHub repo on [vercel.com/new](https://vercel.com/new). Vercel detects Next.js automatically. Set `NEXT_PUBLIC_API_URL` to the backend address when deploying.
