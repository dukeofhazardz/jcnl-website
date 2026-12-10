# Client to provide

Open items where the site needs a fact only the client can supply. Each entry
below appears on the live page as a visible `[CLIENT TO PROVIDE]` marker, so
nothing is presented as finished copy.

Mark an item done by supplying the fact, then removing the matching marker from
the page. Do not replace a marker with an estimate.

---

## Engineering page (`/engineering`)

**This page is currently hidden.** It is out of the navigation and sitemap and
returns 404 until the items below are supplied; the files are kept and it can be
switched back on quickly.

The page is built from one client statement: JCNL undertakes civil engineering
works, construction, facility service management, and design and operational
training, for the Energy, Transport and Construction sectors. Everything below
is detail a buyer would expect but which has not been supplied.

### Capabilities

- [ ] Civil Engineering Works: the scope and packages JCNL actually offers.
- [ ] Construction: the scope and packages JCNL actually offers.
- [ ] Facility Service Management: the scope and packages JCNL actually offers.
- [ ] Design & Operational Training: the scope and packages JCNL actually offers.

### Sectors

- [ ] Named references or completed works in Energy.
- [ ] Named references or completed works in Transport.
- [ ] Named references or completed works in Construction.
- [ ] Permission to name any client, and the wording they will approve.

### Project records (six slots)

For each slot, supply all five fields. A record without a photograph can stay
empty rather than use a stock image.

- [ ] Project 1: photograph, name, sector, year, scope.
- [ ] Project 2: photograph, name, sector, year, scope.
- [ ] Project 3: photograph, name, sector, year, scope.
- [ ] Project 4: photograph, name, sector, year, scope.
- [ ] Project 5: photograph, name, sector, year, scope.
- [ ] Project 6: photograph, name, sector, year, scope.

### Company detail

- [ ] Certifications and professional registrations, with the issuing body and
      registration number for each.
- [ ] Plant and equipment register, if JCNL wants equipment listed.
- [ ] Headcount, or the size of the engineering team, if it should be public.

### Imagery

Hero photographs, 1920×1080, one per slide. Place the file at the path shown and
the page picks it up with no code change.

- [ ] `public/images/engineering/construction-site.jpg` — construction site.
- [ ] `public/images/engineering/civil-works.jpg` — civil works.
- [ ] `public/images/engineering/facility-management.jpg` — facility
      management.
- [ ] `public/images/engineering/power-infrastructure.jpg` — power and energy
      infrastructure.
- [ ] `public/images/engineering/building-retrofit.jpg` — building retrofit.

Portfolio photographs go under `public/images/engineering/projects/`, slots
`project-01.jpg` to `project-06.jpg`, 1600×1200.

---

## Real Estate page (`/real-estate`)

The page carries three **live** listings: a Gwarinpa terrace duplex and the
Gwarinpa blocks of flats, both supplied on 7 December 2026, and a Guzape terrace
duplex supplied on 10 December 2026. All three are in the sitemap, carry
structured data and are indexable. The six **sample** records are commented out
at the bottom of `src/content/properties.ts`, with their helpers, so they are
not rendered or linked anywhere. No address, price, size, developer, estate or
title document has been invented.

### Live listings

Facts still outstanding for the three published records:

**`gwarinpa-terrace-duplex` — 3 units of 4-bedroom terrace duplex + BQ**

- [ ] Photographs: none were supplied. The detail page keeps a quiet frame with
      no placeholder label, so the listing reads as finished until photos arrive.
- [ ] Plot and floor area per unit.
- [ ] Bathroom count. The brief says four bedrooms, two living areas, a guest
      toilet and a self-contained BQ, but not how many bathrooms each unit has.
- [ ] Title document.
- [ ] Street address within Gwarinpa (the record currently publishes the area,
      city and state only).
- [ ] Whether the BQ is included in the ₦200,000,000 unit price.
- [ ] Payment terms and the expected completion date for the remaining 10%.

**`gwarinpa-blocks-of-flats` — Luxurious blocks of flats**

- [ ] Plot and floor area, and the size of each flat type.
- [ ] Title document.
- [ ] Street address within Gwarinpa (area, city and state are published).
- [ ] Whether a service charge applies, and what it covers.
- [ ] Completion date and handover terms.
- [ ] Floor plans for the four unit types.
- [ ] Confirm that `+234-803-507-4079` belongs to the sales team; the other two
      numbers match the site contact details.
- [ ] Confirm the first gallery image is an architectural render and that it may
      be published as such.

**`guzape-terrace-duplex` — Spacious 3-bedroom terrace duplex with BQ space**

- [ ] Photographs: none were supplied. The record carries the walkthrough video
      instead, and its poster frame is the card and social image.
- [ ] Plot and floor area.
- [ ] Bathroom count. The brief says all three bedrooms are en-suite and there is
      a guest toilet; the record publishes three bathrooms.
- [ ] Street address or plot number within the FHA estate in Guzape (area, city
      and state are published).
- [ ] Whether an estate service charge or levy applies, and what it covers.
- [ ] Whether the boys' quarters is built or the land is merely set aside for
      one. The page currently says space is set aside.
- [ ] What the "Net" price excludes, and whether ₦400,000,000 is firm.
- [ ] Confirm the FHA allocation can be published and supply a copy for
      verification.
- [ ] Confirm the walkthrough video was recorded on this unit and may be
      published, and that JCNL may compress and stream it from the site.
- [ ] Captions or a transcript for the walkthrough narration, so the clip meets
      the accessibility bar the rest of the site follows.

### Adding another listing

Supply all of the following for one property. The field names match
`src/content/properties.ts`. The six sample records are commented out at the
bottom of that file if the layout needs reviewing again.

- [ ] `title` — how the property should be named publicly.
- [ ] `status` — available, under offer, or sold.
- [ ] `type` — land, residential, commercial, estate, or other.
- [ ] `location` — area, city and state, as it should read on the card.
- [ ] `price` — in naira, or confirm that it is "Price on request".
- [ ] `sizeSqm` — the plot or floor area, and whether it is one or the other.
- [ ] `bedrooms` and `bathrooms`, where the property has them.
- [ ] `titleDocument` — the exact document name (for example "C of O") and
      confirmation that it can be published.
- [ ] `summary` and `description` — the wording JCNL wants to publish, or
      approval of the wording supplied with the record.
- [ ] `features` — the list of features the seller will stand behind.
- [ ] `listedAt` — the date the property went on the market.
- [ ] Photographs: drop files under
      `public/images/real-estate/<slug>-1.jpg` and onwards, 1600×1067. A record
      with no photographs keeps a quiet image frame; set
      `hideImagePlaceholderText: true` while the frame is empty.
- [ ] `priceNote` when the price needs a qualifier ("Per unit", "From").
- [ ] `unitTypes` when a development is sold in several configurations.
- [ ] `contacts` when the flyer prints direct numbers for the listing.
- [ ] `video` when a walkthrough clip exists: the MP4 under `/public/video/`, a
      poster frame under `/public/images/real-estate/`, and the clip's real
      width and height. Keep a portrait phone clip near 360×640 and under about
      20 MB.
- [ ] `isPlaceholder: false` — only once everything above is confirmed.

The six sample records kept for layout review: `residential-property`,
`commercial-plot`, `estate-land`, `terrace-house`, `mixed-use-building`,
`residential-land`.

### Page-level questions

- [ ] Is JCNL acting as the seller or as an agent for these properties? The
      page currently says only "JCNL lists land, homes and commercial space for
      sale" and confirms nothing on the client's behalf.
- [ ] Are the price bands (under ₦50m, ₦50m–₦150m, ₦150m and above) the right
      split for the real inventory?
- [ ] Should sold listings stay visible on the page? They are currently hidden
      from the grid, the similar listings, the sitemap and the structured data,
      but remain reachable at their URL.
- [ ] Confirm the "How buying works" steps, especially how viewings are arranged
      and who holds the documents during a transaction.
- [ ] Confirm the wording "Availability, pricing and documentation are confirmed
      with our team before any commitment", or supply the sentence the company
      prefers.
- [ ] Supply any disclaimer the company's lawyer requires on listings.

### Imagery

- [x] Hero photographs supplied on 17 November 2026: `residential-exterior.jpg`,
      `land-aerial.jpg`, `modern-home.jpg`, `commercial-building.jpg`,
      `living-space.jpg`, `neighbourhood-street.jpg`.
- [ ] Re-export those six at 1920×1080. Four arrived at 1280×853,
      `land-aerial.jpg` at 1280×719 and `residential-exterior.jpg` at 1280×1707,
      so a wide hero upsamples them and the portrait file crops hard.
- [x] Gwarinpa blocks of flats: two images supplied on 7 December 2026, an
      architectural render and a photograph of the built exterior. Committed as
      `real-estate/gwarinpa-blocks-of-flats-1.jpg` and `-2.jpg`. The render is
      591×331 and the photograph 1000×750, both smaller than the 1600×1067 shot
      list; higher-resolution originals would improve the gallery.
- [ ] Gwarinpa terrace duplex: supply exterior and interior photographs.
- [x] Guzape terrace duplex: walkthrough video supplied on 10 December 2026
      (5:41, 360×640 portrait, 46 MB original). Compressed to 16 MB at
      `public/video/guzape-terrace-duplex.mp4`, with a poster frame at
      `real-estate/guzape-terrace-duplex-poster.jpg`.
- [ ] Guzape terrace duplex: supply exterior and interior photographs, ideally
      1600×1067, so the listing leads with stills and the clip sits alongside
      them.
- [ ] Do not photograph a property until the owner has agreed to it being listed
      publicly, including any neighbouring plot or building in the frame.

---

## Site-wide

These affect every page, not just Engineering.

### Brand assets

- [x] Main logo supplied at `public/logos/logo.png` (1991×790, transparent) and
      used all year, always on white.
- [x] Christmas logo supplied at `public/logos/logo-christmas.png` and made
      transparent. It arrived with its transparency exported as a grey
      checkerboard rather than an alpha channel; the checkerboard was stripped
      and the artwork left untouched. Please export the next one with a real
      alpha channel (PNG, "transparency" on, not a checkerboard pattern).
- [ ] The descriptor line in the current artwork reads "Logistics & Business
      Service Coy" and is cut short; the site's copy and alt text say
      "Company". Confirm the intended wording and, if it is a truncation, send a
      re-export with the full line.
- [ ] Confirm the artwork is final: the current files use flat cyan lettering, a
      dark maroon orbit ring and a dark green globe, whereas the site's palette
      and contrast work were built on the earlier glossy sky-blue and red mark.
      If the new colours are intended, the palette tokens in `globals.css` and
      the icon set should be re-sampled from them.
- [ ] Confirm the Christmas window: the site shows it from 20 November through
      14 January inclusive (Lagos time). Change the dates in
      `src/config/site.ts` if the firm prefers a different run.
- [ ] Favicon / Apple touch icon: the current four are drawn from a `J` mark and
      the wordmark, not from the supplied logo. Confirm whether to regenerate
      them from the globe/orbit mark (square crop on white).
- [ ] Confirm the registered name, the acronym and the descriptor wording. The
      site uses "JESRUDEB@CONNECT NIGERIA LIMITED", "JCNL" and "A LOGISTICS &
      BUSINESS SERVICES COMPANY", and the tagline "EVOLVE – INNOVATE – RELAX".
- [ ] Confirm the registration number printed in the logo, **RC471840**. The
      footer prints it in the copyright line; it needs a yes/no before launch.

### Photography

Every slot has a fixed path and a branded placeholder, so a missing file never
breaks a page. The full list with dimensions and framing rules is in
`public/images/README.md`.

- [ ] The service-line hero photographs on `/about`, `/business-services`,
      `/cargo-and-freight` and `/integrated-farms`, and the gallery and product
      frames on `/visa-and-tours`. The six files for the home hero have been
      supplied and are in place.
- [ ] Confirm the source and credit for the six home hero photographs already
      in `public/images/home/`. They arrived without a licence note.
- [ ] Written permission to use each photograph that shows an identifiable
      person, a named property or a third-party brand.
- [ ] A credit line or licence note for every file that is not JCNL's own. Record
      it in `public/images/CREDITS.md`.

### Contact channels

- [ ] Confirm which email addresses are current. The site currently shows
      `info.services@jesrudebconnect.com` as the main address and lists
      `info.jcnl@gmail.com` and `jesrudeb.connect@gmail.com` for cargo.
- [ ] Confirm which phone numbers are current. The site currently shows
      `+234-803-469-0000` for calls and `+234-816-082-6809` for calls and
      WhatsApp.
- [ ] Confirm the canonical domain. The site currently assumes
      `https://jesrudebconnect.org` through `NEXT_PUBLIC_SITE_URL`.
- [ ] Confirm the inbox that should receive contact-form messages, and pick an
      email provider. Until both are supplied, `/api/contact` validates each
      submission and acknowledges it without sending anything.
