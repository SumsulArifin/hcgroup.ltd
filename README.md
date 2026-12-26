# Hengchen Group Co., Ltd. — Corporate Website

A rebuild of [hcgroup.ltd](https://www.hcgroup.ltd/) as a modern, responsive
Next.js corporate site.

All company information — copy, figures, product specifications, news, contact
details and imagery — is taken from the reference site. Nothing has been
invented: where the source site publishes no data (for example a downloadable
catalogue), the site says so rather than filling the gap.

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 — design tokens in `src/app/globals.css` |
| Animation | Framer Motion, with `prefers-reduced-motion` honoured throughout |
| Icons | Lucide React (brand marks inlined in `components/ui/social-icons.tsx`) |
| Forms | React Hook Form + Zod, validated on both client and server |
| Images | `next/image` with AVIF/WebP output |

## Getting started

```bash
npm install
npm run dev
```

The site runs at <http://localhost:3000>.

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
npx tsc --noEmit  # type check
```

## Project structure

```
src/
  app/                    # routes — one folder per navigation section
    api/                  # form submission endpoints
    sitemap.ts robots.ts  # generated SEO files
    not-found.tsx         # custom 404
  components/
    layout/               # header, footer, page hero
    navigation/           # desktop dropdowns, mobile drawer, language switcher
    sections/             # homepage and page-level sections
    cards/                # sector, product, project, news cards
    forms/                # contact, careers, cooperation forms
    ui/                   # buttons, fields, reveal animations, primitives
  data/                   # ALL site copy — edit content here, not in components
  lib/                    # utils, Zod schemas, submission delivery
public/
  images/{sectors,products,facilities}/
  logos/
```

### Editing content

Every piece of copy lives in `src/data/`. Components never hardcode text, so
content can be updated without touching markup:

| File | Covers |
| --- | --- |
| `company.ts` | Name, tagline, contact details, social links, headline figures |
| `navigation.ts` | Main nav, dropdowns, footer columns |
| `sectors.ts` | The five industrial sectors |
| `products.ts` | Product catalogue, categories, specifications |
| `projects.ts` | Production bases, project highlights, partner types |
| `news.ts` | Articles and categories |
| `about.ts` | Profile, Chairman's and GM's messages, timeline, culture, credentials |
| `capabilities.ts` | Production sites, workshops, supply chain, R&D, advantages |
| `careers.ts`, `cooperation.ts`, `responsibility.ts`, `contact.ts` | Per-page copy |

Adding a sector, product or article to its data file automatically creates its
detail page, sitemap entry and navigation link.

## Form submissions

The three forms post to `/api/contact`, `/api/careers` and `/api/cooperation`.
Each endpoint re-validates the payload server-side with the same Zod schema the
browser used, then hands it to `src/lib/submissions.ts`.

Delivery is configured with one environment variable:

- **`CONTACT_WEBHOOK_URL` set** — each submission is POSTed there as JSON.
- **unset** — the submission is validated and written to the server log, and
  the visitor is still shown the Group's direct email and phone number.

Copy `.env.example` to `.env.local` to configure. Résumé uploads are accepted
as PDF/Word up to 10 MB; the API forwards the file's name, size and type —
wire up object storage if the files themselves need to be retained.

## Accessibility

Verified with axe-core (WCAG 2.1 A/AA) across every route at 1440px —
**zero violations**. Also checked:

- No horizontal overflow at 375 / 390 / 430 / 768 / 1366 / 1440 / 1920px.
- Exactly one `<h1>` per page; semantic landmarks throughout.
- Skip link as the first tab stop; visible 2px focus rings on all controls.
- Mobile menu is a labelled dialog that locks scroll and closes on `Escape`.
- `prefers-reduced-motion: reduce` disables all entrance animation and settles
  counters on their final values immediately.
- Text contrast meets AA on both the white and `#f4f7f9` backgrounds.

## SEO

Per-page titles, descriptions, canonical URLs and Open Graph metadata;
generated `sitemap.xml` and `robots.txt`; and JSON-LD structured data for
`Organization`, `WebSite`, `Service` (sectors), `Product`, `NewsArticle` and
`ContactPage`.

## Notes

- **Language switcher** — the reference site offers an EN / 中 toggle but
  publishes no Chinese pages. The switcher stores the preference and tells the
  visitor plainly that Chinese pages are in preparation, rather than linking to
  nothing.
- **Download Centre** — the source site has no downloadable files. The page
  states that and routes visitors to the contact form.
- **Imagery** — all photography and the logo are the Group's own assets, taken
  from the reference site.
