# Malar Dental Studio

A complete small-business website for **Malar Dental Studio**, a family dental clinic in
Kakkanad, Kochi, Kerala. The first screen answers the three questions every local patient
actually has — *what do you do, where are you, and how do I book?* — and the rest of the
page earns trust with open pricing, named dentists, a sterilisation process, patient
stories and a working appointment-request form.

> **Note:** Malar Dental Studio is an original brand concept created for portfolio /
> client-style work. The clinic, dentists, patient stories, phone number and prices are
> illustrative (priced believably for Kochi), not a real business listing. All copy and
> design are original; there are no stock photos or external images.

## Who it's for

- Local patients comparing clinics on price and trust before calling
- Nervous patients and parents who need reassurance before booking
- The clinic owner, who wants fewer "how much is cleaning?" phone calls and more
  confirmed appointments

## Stack

- **Vite + TypeScript** (vanilla, no framework) — fast to load, easy to hand over
- Semantic HTML5 landmarks, hand-written CSS design tokens, inline SVG illustration
- No external fonts, images or trackers — system serif/sans stack only

## Features

- **Hero that answers what / where / how** — gentle dentistry, Kakkanad address, opening
  hours (today's hours computed in JS), 4.9★ rating, *Book* and tap-to-call buttons
- **Treatments & open prices** — 12 services with realistic INR ranges, rendered from
  `src/data.ts`, with a working category filter (Preventive / Restorative / Cosmetic /
  Braces & Implants). Each row's "Book this" pre-selects that treatment in the form.
- **Meet the dentists** — three named dentists with credentials, languages spoken
  (Malayalam / English / Hindi) and clinic days
- **Why us + sterilisation steps** — the trust-building process, step by step
- **Patient stories** — specific, named, treatment-tagged
- **Appointment booking form** (front-end only, no backend):
  - Indian mobile validation (accepts `9847012345`, `+91 98470 12345`, `09847012345`)
  - Treatment select populated from the same data as the price list
  - Date picker with `min` = today, defaulting to tomorrow
  - Selectable time-slot toggle buttons
  - Inline errors, focus moved to the first problem, and a confirmation summary panel
    on success with a "Book another visit" reset
- **Location, hours & FAQ accordion** — address, parking/metro directions, Google Maps
  link, one-open-at-a-time FAQ with `aria-expanded`
- **Accessibility** — skip link, labelled controls, `aria-pressed`/`aria-expanded`,
  visible focus rings, strong contrast, `prefers-reduced-motion` support
- **SEO** — local-business meta description, Open Graph/Twitter tags, and `Dentist`
  JSON-LD structured data with address and opening hours
- **Responsive** — mobile menu, single-column stacking, tap targets sized for phones

## Project structure

```
malar-dental-studio/
├── index.html        # Semantic page, SEO meta, JSON-LD
├── src/
│   ├── main.ts       # Rendering, filter, accordion, booking form logic
│   ├── data.ts       # Services, dentists, stories, FAQs, time slots
│   └── style.css     # Design tokens + all styling
├── vite.config.ts
└── tsconfig.json     # strict TypeScript
```

## Run it

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # type-check (tsc --noEmit) + production build into dist/
npm run preview  # preview the production build
```

Requires Node.js 18 or newer.

## Design notes

Warm clinical direction: soft ivory paper, deep teal ink, and coral reserved for the
few places a hand or eye should go (prices' book links, the smile arc, focus rings).
Friendly serif headings (Georgia) with a clean system sans, arch-shaped dentist panels
and an inline-SVG smile motif instead of stock photography — deliberately avoiding the
generic gradient-and-card-grid template look.
