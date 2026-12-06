# Lirio Hair Studio (concept website)

A **concept website** for an imaginary hair salon, designed and built by
[LOGICYN Digital Solutions](https://logicyn-website.vercel.app) to show what a salon
website can look like. **Lirio Hair Studio is not a real business**: the address, phone
number (a reserved 555-01xx number) and prices are examples, the booking form is a demo
that sends nothing, and the site asks search engines not to list it.

## What it shows

- A one-page site made for phones: services with prices and times, the studio's approach,
  a gallery, hours and location.
- A **demo booking form**: choose a service, day and time, with checks (for example
  "closed on Mondays") and a confirmation step. No personal details are asked for, and
  nothing is sent.
- One tap to call or text.
- English and Spanish (`/es`), with a language switch.
- Its own soft, elegant look (Cormorant Garamond and Jost, blush, warm white and plum),
  to show a design made for the business's brand.
- Accessible (WCAG 2.2 AA checks in the tests), fast and static.

## Built with

Next.js 16, TypeScript, Tailwind CSS 4, Lucide icons. Tested with Playwright (desktop and
phone, including axe accessibility checks) on GitHub Actions. Hosted on Vercel.

Photos: [Unsplash](https://unsplash.com) (free to use under the Unsplash License).

## Run it locally

```bash
npm install
npm run dev                       # http://localhost:3000
npm run build && npm run test:e2e # browser tests
```

All text, services and prices are in `src/content/salon.ts`; photos are listed in `src/content/photos.ts`.
