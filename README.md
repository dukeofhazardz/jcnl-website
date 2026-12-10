# JCNL — JESRUDEB@CONNECT NIGERIA LIMITED

Website for JCNL, an indigenous Nigerian logistics and business services
company established in 2003, with offices in Lagos and Abuja.

Built with Next.js 16 (App Router, `cacheComponents`) + TypeScript strict +
Tailwind CSS v4, `motion` for animation, `lucide-react` for icons, Fraunces +
Hanken Grotesk via `next/font`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run lint
npm run typecheck  # next typegen && tsc --noEmit
```

Node 20+ is required by Next 16.

On Windows PowerShell, `npm` resolves to `npm.ps1`, which the execution policy
blocks. Run the scripts as `cmd /c "npm.cmd run build"` instead.

## Routes

| Route | Content |
|---|---|
| `/` | Home — hero carousel, mission, service-line index, contact |
| `/about` | Live: the company record, mission, service lines, both offices |
| `/visa-and-tours` | Live: Tour360, TRAVELCredit, VISA-Assist247, LESS 20.0, timeline, gallery |
| `/business-services` | Live: four service lines, seven sectors, funding support, eight instruments, two-path CTA |
| `/cargo-and-freight` | Live: platform, air and sea, scroll-drawn route, cargo desk, quote form |
| `/integrated-farms` | Live: story, 16-facility grid, values band, location, enquiry |
| `/engineering` | Hidden for now — returns 404. Files kept; see the note below. |
| `/real-estate` | Live: three listings, filters, buying steps, enquiry band |
| `/real-estate/[slug]` | Live: gallery, facts, features, sticky enquiry card, similar listings |
| `/contact` | Live: two offices, four direct channels, message form with `?service=` preselection, WhatsApp band, closing tagline |
| `/styleguide` | Dev only. Returns 404 in production. |

Every route opens with the same `<HeroCarousel>`: 4–6 slides and 6s autoplay.
Every route also has its own `<h1>`, its own
`title`/`description`/canonical, and its own social card title, so a shared link
describes the page it points at. The property detail route is the one exception:
a listing must lead with its own facts, so it opens with a dark masthead instead.

`/about` is built from brief facts only: registered name, 2003, the two offices,
the sectors and the six service lines. No history, headcount, client, award or
credential was invented. Copy lives in `src/content/about.ts`.

`/visa-and-tours` is assembled from `src/components/sections/tours/`:
`tour360-section`, `travelcredit-section`, `visaassist-section`,
`less20-section`, `tour-timeline`, `tour-gallery` (with a lazily loaded,
focus-trapped lightbox) and `tour-enquiry`. All of its copy lives in
`src/content/tours.ts`.

`/integrated-farms` is assembled from `src/components/sections/farms/`:
`farm-story`, `farm-facilities` (the sixteen-item animated grid),
`farm-values` (the sky-tint band), `farm-location` and `farm-enquiry`. Copy and the
facility list live in `src/content/farms.ts`. Both service pages close with the
shared `components/sections/enquiry-band.tsx`.

`/cargo-and-freight` is assembled from `src/components/sections/freight/`:
`freight-intro` (the platform and its three traits), `freight-modes` (air
against sea), `freight-route` (the four steps on a line that draws as you
scroll), `freight-contact` (the cargo desk) and `freight-quote`. Copy lives in
`src/content/freight.ts`.

`/engineering` is assembled from `src/components/sections/engineering/`:
`engineering-capabilities` (four service lines), `engineering-sectors` (the
three sectors as a numbered list), `engineering-approach` (consult, design,
build, maintain on the deep ink band), `engineering-portfolio` (six empty project
records) and `engineering-cta` (the sky closing band). Copy lives in
`src/content/engineering.ts`.

The route is hidden for now (7 Dec 2026): it is out of the nav and the home
service cards, out of the sitemap (which is built from the nav), and
`src/app/engineering/page.tsx` returns 404 until the client supplies the items
listed in `CLIENT_TODO.md`. The original page is kept commented below a
`notFound()` guard in that file. To bring it back, uncomment the page, the nav
entry in `src/config/site.ts` and the service card in
`src/content/page-copy.ts`.

`/business-services` is assembled from `src/components/sections/business/`:
`business-intro` (the positioning and four service lines), `business-sectors`
(seven sectors as a ruled index), `business-funding` (the deep ink band and
the HYP project types), `business-instruments` (eight documents and the
due-diligence note) and `business-cta` (the two enquiry paths). Copy lives in
`src/content/business-services.ts`.

`/real-estate` is assembled from `src/components/sections/realestate/`:
`real-estate-intro`, `property-explorer` (type, location, price and sort, with a
live count, a reset and two empty states), `property-card`, `real-estate-process`
and the shared enquiry band. `/real-estate/[slug]` adds `property-masthead`,
`property-gallery` (swipe, thumbnails, lazily loaded lightbox),
`property-video`, `property-enquiry-card`, `property-navigation` and
`similar-properties`. Copy
lives in `src/content/real-estate.ts`; the listings live in
`src/content/properties.ts` — see **How to add a property** below.

**Three live listings ship.** The Gwarinpa terrace duplex, the Gwarinpa blocks
of flats and the Guzape terrace duplex are indexed and appear in the sitemap and
JSON-LD. The Guzape record carries a walkthrough clip instead of photographs: its
poster frame is the card image until stills arrive. Six sample records
are commented out at the bottom of `src/content/properties.ts`, together with
their helpers, so the layout can be reviewed again without rewriting them.
Nothing on a live record is invented: a fact the client has not supplied is
left out. A restored sample keeps `isPlaceholder: true`, which marks it on the
card and detail page and keeps it out of the index, the sitemap and the JSON-LD.

**Service pages can carry a subject into `/contact`.** The Business
Services closing cards link to `/contact?service=…`, and the contact page uses
that value to preselect the service dropdown. `resolveContactService` in
`src/content/contact.ts` maps the navigation slugs, the short page keys and the
two Business Services intents onto the seven form options, so an older link still
lands on the right row. The form sits inside its own `Suspense` boundary, which
keeps `/contact` static.

A property enquiry goes one step further:
`/contact?service=real-estate&property=<slug>` preselects Real Estate and
prefills the message with the listing title and its absolute URL. The slug is
looked up in `src/content/properties.ts`; an unknown value is ignored rather than
echoed back into the form.

`/contact` is assembled from `src/app/contact/page.tsx` (offices, channels, the
WhatsApp band and the tagline) and
`src/components/sections/contact/contact-form.tsx` (the form, validation and its
idle, submitting, success and error states). Copy lives in
`src/content/contact.ts`; addresses, numbers, emails and Maps links come from
`src/config/site.ts`.

**Engineering is built from verified facts only.** The client supplied four
service lines and three sectors. Every other detail a buyer would expect, such
as project names, dates, photographs, certifications, equipment or headcount,
is rendered as a visible `[CLIENT TO PROVIDE]` marker through
`components/ui/client-todo.tsx`. The full list of outstanding items is in
`CLIENT_TODO.md`; remove a marker only when the fact is supplied.

Both forms post to `src/app/api/contact/route.ts`. **That route is a stub:** it
validates the payload, refuses bad JSON, invalid fields and oversized values,
then returns `{ ok: true }`. The contact form sends `form: "contact"` with its
five fields; the cargo quote omits `form` and keeps its six-field contract. No
email is sent and nothing is stored. To connect a provider, replace the marked
block in `handleContact` and read `CONTACT_EMAIL_API_KEY`, `CONTACT_EMAIL_FROM`
and `CONTACT_EMAIL_TO`, keeping the `{ ok: true }` response so the form does not
change. The same details can always be sent by hand from the WhatsApp button,
which prefills the message from whatever is in the form.

## Structure

```
src/
  app/                 routes, layout, sitemap, robots, manifest, icons, 404
  components/
    carousel/          hero-carousel
    layout/            header, mobile menu, footer, WhatsApp FAB
    sections/          enquiry band, about/*, tours/*, farms/*,
                       freight/*, engineering/*, business/*, realestate/*,
                       contact/*
    ui/                button, card, section, container, typography, reveal,
                       parallax, smart image, geometric pattern, client todo
  config/site.ts       single source of truth: brand facts, nav, contact
  content/             slides, page copy for every route, typed image manifests
  lib/                 cn, motion tokens, metadata, structured data, media and
                       visibility hooks, brand asset probe
```

Server components by default. `"use client"` is limited to the header, mobile
menu, WhatsApp FAB, button (magnetic pull), reveals, parallax, the carousel, the
timeline, the gallery, the two forms and `SmartImage`.

## Rendering and performance

- Every public route is static. There is no `loading.tsx`: with
  `cacheComponents` it made each page stream a placeholder shell first, which
  shifted the footer by thousands of pixels, delayed LCP and left a no-JS
  visitor on "Loading page" forever. The full page now arrives in the first HTML
  response.
- There is no route-transition wrapper. A full-page opacity animation suppresses
  LCP candidates in Chrome and cost more than the fade was worth. The hero `h1`
  is the LCP element.
- The hero renders all slides stacked at opacity 0, so the next image decodes
  before it is needed. Only the first slide is `priority`; the rest lazy-load.
  Images go through `next/image` with `sizes` matched to the frame.
- The gallery lightbox and its larger images are imported dynamically, so they
  are not in the first bundle for someone who never opens them.
- Fonts are self-hosted by `next/font` with `display: "swap"` and `size-adjust`
  fallbacks, and only the two variable families are loaded.
- Every image sits in a fixed aspect box, so no image load can move the layout.
  Cumulative layout shift is 0 on every route.
- Motion is limited to `transform` and `opacity`, and every animation is off
  under `prefers-reduced-motion`.

Measured with Lighthouse against `next start`, mobile preset: Performance 65–68,
Accessibility 100, SEO 100, CLS 0, FCP 1.2–1.4s. Performance on this machine is
noisy (identical builds scored 24–68, TBT 850ms–9.3s depending on background
load), so treat the number as indicative and re-measure on the target host.
Accessibility and SEO are stable.

The Real Estate routes were measured the same way, with the untouched home page
as a control: `/real-estate` scored Performance 45 mobile and 52 desktop while
`/` scored 50 and 59, CLS 0 on both, Accessibility 100, SEO 100. The sample
records are now commented out, so their detail routes no longer exist. Measure
the live listing pages on the target host.

## SEO and metadata

- `src/lib/metadata.ts` builds the per-page `title`, `description`, canonical,
  Open Graph and Twitter tags. Call `pageMetadata({ title, description, path })`
  in each route's `metadata` export. Omit `title` only on the home page, which
  uses the site default. Pass `noindex: true` for a page that must stay out of
  the index, and `image` only for a photograph that actually exists.
- `src/app/sitemap.ts` lists the nine public routes plus every published
  property (`isPlaceholder: false` and not `sold`). `src/app/robots.ts` allows
  everything and points at the sitemap.
- `src/lib/structured-data.ts` emits one `Organization` JSON-LD block from
  `src/config/site.ts`: registered name, acronym, URL, slogan, founding year,
  description, both postal addresses, both phone numbers, email and social
  profile. It also builds the property `ItemList`, the `RealEstateListing` block
  and the breadcrumb trail; the listing block refuses placeholder records.
- `src/app/not-found.tsx` is the 404, marked `noindex`.
- Icons: `src/app/favicon.ico`, `src/app/apple-icon.png` and
  `src/app/manifest.ts` (with `/icons/icon-192.png` and `/icons/icon-512.png`).

## Design system

One palette for every route. Tokens live in `src/app/globals.css` under `@theme`;
`/styleguide` renders the swatches, contrast pairings and components. There are
no per-page accent overrides.

| Role | Token | Value | Use |
|---|---|---|---|
| Ground | `white` | `#ffffff` | page, cards, header, footer, logo ground |
| Soft grey | `mist-50` / `mist-100` | `#f6f9fb` / `#eef3f7` | quiet bands, cards |
| Sky tint | `sky-50` / `sky-100` | `#eff9fe` / `#d9f1fd` | secondary surfaces |
| Brand sky | `sky-500` | `#00bafc` | logo fill; shapes, icons, dividers, large graphics only |
| Sky text | `sky-700` / `sky-800` | `#0072ab` / `#075a85` | links, small UI, primary button ground |
| Red | `red-500` / `red-600` / `red-700` | `#d71920` / `#b31217` / `#8f0d12` | CTA emphasis, badges, status, active details |
| Gold | `gold-300` / `gold-400` / `gold-600` | `#e8cf8a` / `#d4af4a` / `#8a6a14` | thin rules, ornaments, badge borders; text uses gold-600 |
| Ink | `ink-950` … `ink-500` | `#061826` … `#556b78` | body, headings, secondary text |

Checked pairings (WCAG AA): ink-950 on white 18.00:1; sky-700 on white 5.26:1;
white on sky-700 5.26:1; white on red-600 6.09:1; ink-950 on sky-500 8.08:1;
gold-600 on white 5.06:1. **sky-500 on white is 2.23:1** — graphics only, never
text. **white on sky-500 is also 2.23:1** — never a label on the sky field.

Dark bands are limited to deep ink (`ink-950`) feature bands on freight,
engineering, business, real estate and the home contact block. The logo is never
placed on one.

## Assets

### Logo

One logo, always on pure white. It carries a soft drop shadow, so any tint
behind it reads as a grey halo; the header, footer, mobile menu, 404, styleguide
and splash all give it white. The files and their real intrinsic dimensions live
in `src/config/site.ts` under `logo`:

| Variant | File | Size | Ground |
|---|---|---|---|
| Main (all year) | `public/logos/logo.png` | 1991×790 | pure white only |
| Christmas | `public/logos/logo-christmas.png` | 1991×790 | pure white only |

`src/components/ui/Logo.tsx` wraps the image in a link home and renders both
variants in one grid cell. Only one is displayed, chosen by
`data-seasonal-logo` on `<html>`. CSS does the swap, so there is no image
request after hydration, no flash and no layout shift. Both files are the same
size, so the reserved box cannot move.

Both PNGs are transparent. The Christmas artwork was delivered with its
transparency exported as a grey checkerboard; the background was stripped back
to alpha without touching the drawing (`scripts/strip-logo-background.mjs`).
Any replacement must be exported with a real alpha channel, not a checkerboard.

**How the Christmas switch works.** `seasonalLogos` in `src/config/site.ts` is a
list of date windows. One exists now:

```ts
{
  id: "christmas",
  start: "2026-11-20",   // first day it shows
  end:   "2027-01-14",   // last day it shows, through 23:59
  timeZone: "Africa/Lagos",
  altSuffix: "Christmas edition",
}
```

The site is statically generated, so the date is not checked at build time. A
tiny blocking script (`src/components/brand/seasonal-logo-script.tsx`) runs
before the body paints, compares today's calendar date in Lagos time against the
windows and writes `data-seasonal-logo`. The main logo returns automatically the
next day. To change the dates, edit `start`/`end`. To add a window (Easter,
Independence Day), add another object to the list; nothing else changes. With
JavaScript off, or if anything throws, the main logo stays visible.

QA overrides: `?logo=christmas` and `?logo=main` force a variant for the current
page view only. They are never stored, so a refresh without the query string
returns to the date-driven logo.

`public/logos/logo-christmas.png` was delivered with its transparency exported
as a grey checkerboard (a flat RGB file), so it could not sit on white. The
checkerboard was stripped in place, leaving the drawing, size and colours alone:
`node scripts/strip-logo-background.mjs public/logos/logo-christmas.png`. The
result is a transparent RGBA PNG. Any replacement the client sends must be
exported with a real alpha channel; if it arrives flattened again, run the same
script on it.

The old cream/black/white wordmarks (`cream-logo*.png`, `black-logo*.png`,
`white-logo.png`) have been removed from the working tree; they are still in git
history if needed.

### Photography

Every image is referenced from the typed manifest in `src/content/images.ts`.
`<SmartImage>` reads the path; if the file is missing or fails to load it renders
a branded white-on-sky placeholder, so the site never shows a broken image
and never shows a blank box. To publish a real photo, drop the file at the exact
path in the manifest and rebuild. The shot list, dimensions and framing rules are
in `public/images/README.md`; attribution goes in `public/images/CREDITS.md`.

### Social card and icons

| File | Size | Used by |
|---|---|---|
| `public/images/og/default.jpg` | 1200×630 | every page's Open Graph and Twitter card |
| `src/app/favicon.ico` | 16/32/48 | browser tab |
| `src/app/apple-icon.png` | 180×180 | iOS home screen |
| `public/icons/icon-192.png`, `icon-512.png` | 192, 512 | web app manifest |

The icon PNGs and the social card are built from the logo on white: the mark on
plain white for the card, the same mark cropped square for the tab and home
screen. Replace any of them with artwork from the client at the same path and
size; nothing else needs to change. The Organization JSON-LD `logo`, the Open
Graph image and the favicon always use the **main** logo, never the seasonal one.

## Editing content

- **Contact details, nav, socials:** `src/config/site.ts`. Nothing else should
  contain a phone number, email or address.
- **Hero slides:** `src/content/slides.ts`. One entry per slide: `id`, `image`,
  `alt`, `headline`, `sub`, `cta`. Page-level framing (label, eyebrow)
  is in `src/content/page-copy.ts`.
- **About copy:** `src/content/about.ts`. The story, mission, six service lines,
  office framing and the closing band. Offices themselves come from
  `src/config/site.ts`.
- **Visa & Tours copy:** `src/content/tours.ts`. Four products, the 14 LESS 20.0
  services, the four Tour360 steps, the gallery entries and the anchor list.
- **Integrated Farms copy:** `src/content/farms.ts`. The farm record, the sixteen
  facilities in the client's order and the three values.
- **Cargo & Freight copy:** `src/content/freight.ts`. The platform paragraph and
  traits, the two modes, the four route steps, the cargo desk and the quote form
  states. The form's own labels and validation messages sit in
  `components/sections/freight/freight-quote.tsx`, next to the fields they
  describe.
- **Engineering copy:** `src/content/engineering.ts`. The four capabilities,
  three sectors, four approach steps, the portfolio framing and the closing CTA.
  Add real project records in `src/content/images.ts` and swap the literal
  marker in `components/sections/engineering/engineering-portfolio.tsx` for the
  supplied name. Do not add a claim that is not in `CLIENT_TODO.md` as answered.
- **Business Services copy:** `src/content/business-services.ts`. The four
  service lines, seven sectors, funding paragraph, seven HYP project types, eight
  instruments, the exact due-diligence note and the two enquiry intents. The
  instruments are listed by name and family only; do not add a rate, return or
  eligibility claim. `businessIntents` is shared by the closing cards and the
  hero; the contact page maps each `value` onto the service dropdown, so edit a
  label or `value` there once.
- **Contact page copy:** `src/content/contact.ts`. The office and channel
  framing, the seven service options and their aliases, the form labels, notes and
  validation messages, the WhatsApp band and the closing tagline. Addresses and
  numbers stay in `src/config/site.ts`.
- **Real Estate:** the listings are `src/content/properties.ts`; the copy around
  them is `src/content/real-estate.ts`. Add a property with the guide below, and
  never put a price, size, address or title document in the copy file.
- **Images:** add the file under `public/images/...`, then point its manifest
  entry in `src/content/images.ts` at the path. `<SmartImage>` shows a branded
  placeholder until the file exists, so a missing image is never a broken one.
- **Colour, type, motion:** `src/app/globals.css` and `DESIGN.md`.

Nothing on a page is typed into JSX. If a sentence needs to change, it lives in
`src/content/`; if a number needs to change, it lives in `src/config/site.ts`.

## How to add a property

Everything about a listing lives in one object in
`src/content/properties.ts`. No component changes are needed.

1. **Copy an existing record** and give it a unique `id` and `slug`. The slug is
   the URL: `/real-estate/<slug>`. Use lower-case words joined by hyphens.
2. **Fill in the facts** the client has supplied: `title`, `status`
   (`available`, `under-offer` or `sold`), `type` (`land`, `residential`,
   `commercial`, `estate` or `other`), `location`, `price` in whole naira (or
   `null` for "Price on request"), `currency: "NGN"`, and the optional
   `priceNote`, `sizeSqm`, `bedrooms`, `bathrooms`, `titleDocument`, `featured`
   and `listedAt`. Leave a field out rather than guessing it.
3. **Write the copy**: one-sentence `summary`, then `description` (a blank line
   separates paragraphs) and a `features` array. On a live record an omitted
   feature list simply hides the section. A restored sample shows the
   `[CLIENT TO PROVIDE]` note instead.
4. **Add structured extras when they apply**: `unitTypes` for a development
   sold in several configurations (each with its own price), `contacts` for
   numbers printed on the listing, and `priceNote` for a qualifier such as
   "Per unit" or "From". The page renders them only when present.
5. **Drop the photographs** into `/public/images/real-estate/`, named after the
   slug: `<slug>-1.jpg`, `<slug>-2.jpg`, and so on. Each entry in `images` points
   at one of those paths and carries a real `alt` line. The gallery shows a
   thumbnail per entry. A record with no photographs uses `images: []` and
   `hideImagePlaceholderText: true`, which keeps the frame but removes the shot
   label.
6. **Add a clip when the client supplies one.** Put the compressed MP4 under
   `/public/video/` and a poster frame from it under
   `/public/images/real-estate/`; point `video` at both, with the clip's real
   `width` and `height`. The player replaces the empty gallery when there are no
   photographs, and the poster becomes the card and social image. Keep the clip
   near 360×640 for a portrait phone walkthrough and under about 20 MB; the page
   only fetches metadata until a visitor presses play.
7. **Set `isPlaceholder: false`** once the record is real. That removes the
   sample ribbon, allows the page to be indexed and adds it to the sitemap and
   the JSON-LD. Until then the record stays out of all three.

A new record needs a rebuild and deploy: the detail routes are generated from
`generateStaticParams`, and the route is marked `ensureStatic = "navigation"` so
an unknown slug returns a real 404. A record added to a running server will not
appear until the next build.

`sold` records stay reachable at their URL but disappear from the grid, the
similar listings, the prev/next navigation, the sitemap and the structured data.
A price of `null` is listed as "Price on request" and stays visible under every
price filter.

## Accessibility

Semantic landmarks, skip link, visible focus, keyboard-operable menu with focus
trap, alt text on every meaningful image, WCAG AA contrast (measured, see
`DESIGN.md`), and full support for `prefers-reduced-motion`. Without JavaScript,
reveal-animated content is forced visible and the hero still renders.

The hero carousel is a named region with `aria-roledescription="carousel"`,
arrow-key and swipe navigation, a live region for slide changes, and no autoplay
under reduced motion. Forms announce validation and success through `aria-live`,
and focus moves to the success heading.

Known, accepted deviations: `<main>` and the two form success headings carry
`outline-none`. The first is the skip-link target and is never tabbed to; the
second is focused programmatically after a submit and the heading itself is not
an interactive control.

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://jesrudebconnect.org` | Canonical origin for metadata, sitemap, robots, JSON-LD |

**Open item:** the production domain has not been confirmed. Set
`NEXT_PUBLIC_SITE_URL` before launch.

## Deployment

Any Node host that supports Next 16 (Vercel is the path of least resistance).
`next build` prerenders every static route; `/sitemap.xml`, `/robots.txt` and
`/manifest.webmanifest` are generated from code.

Before the first deploy:

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. Upload the client's photography (see
   `CLIENT_TODO.md`).
3. Point the contact API route at an email provider, or leave it returning
   `{ ok: true }` and rely on the WhatsApp and mailto channels.
4. Re-run Lighthouse on the deployed URL, not locally.

## Project documents

- `PROJECT_BRIEF.md` — the brief, verbatim.
- `SKILLS_MAP.md` — which installed skill covers which part of the brief.
- `DESIGN.md` — tokens, contrast measurements, component and motion rules.
- `CLIENT_TODO.md` — outstanding client input, page by page.
- `public/images/README.md` — image conventions and the current shot list.
- `public/images/CREDITS.md` — attribution for licensed assets.
