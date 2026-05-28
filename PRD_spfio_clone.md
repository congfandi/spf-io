# PRD — spf.io Landing Page Clone + Pricing Calculator

**Version:** 1.0  
**Status:** Draft  
**Purpose:** Coding test — clone the spf.io landing page and integrate a new Pricing Calculator feature  

---

## 1. Project Overview

Recreate the spf.io landing page as a Next.js application deployed to Firebase Hosting. The primary new feature is a **Pricing Calculator** section embedded in the landing page that allows users to estimate the cost of their event before requesting a quote.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Hosting | Firebase Hosting |
| Pricing Data | Local JSON file (`/data/pricing.json`) |
| No backend required | All logic runs client-side |

### Firebase Hosting Notes
- Output via `next export` (static export) or Next.js Firebase adapter
- `firebase.json` must point to `.next` or `out` directory depending on export mode
- Use `next build && next export` for fully static deployment
- `rewrites` in `firebase.json` to handle Next.js routing

---

## 3. Scope

### In Scope
- Full landing page clone (single page, all sections)
- New **Pricing Calculator** section
- Pricing data loaded from a JSON file
- "Request a Quote" CTA updated to link to/from the Pricing Calculator

### Out of Scope
- Authentication / user accounts
- Actual payment processing
- Sub-pages (Products, Solutions, Resources, Blog, etc.)
- Backend API

---

## 4. Landing Page Sections (Clone)

Recreate all sections from the original spf.io homepage in order:

| # | Section | Description |
|---|---|---|
| 1 | **Navbar** | Logo, nav links (Product, Solutions, Resources), "Request a Quote" CTA button |
| 2 | **Hero** | Headline, subheadline, primary CTA → scrolls to Pricing Calculator |
| 3 | **Trusted Logos** | Horizontal scrolling logo carousel (Volvo, Accenture, Databricks, etc.) |
| 4 | **Pain Points** | 6 bullet problems the platform solves |
| 5 | **Product Pillars** | Tabs: Events / Content / Conversations — each with features, quote, and image |
| 6 | **Integrations** | Streaming platform logo grid (Zoom, YouTube, Streamyard, etc.) |
| 7 | **💰 Pricing Calculator** | **NEW FEATURE — see Section 5** |
| 8 | **Additional Services** | On-call Support, Professional Captioners, etc. |
| 9 | **FAQ** | Accordion with billing and subscription questions |
| 10 | **Blog Preview** | 3 latest articles (static/placeholder data) |
| 11 | **Final CTA Banner** | "Make your events accessible today" + Request a Quote button |
| 12 | **Footer** | Links grouped by Product / Solutions / Company / Support + social icons |

> **CTA change:** The Hero section's primary CTA button changes from "Request a Quote" (external link) to **"Calculate Your Price"** which smooth-scrolls to the Pricing Calculator section. A secondary "Request a Quote" link remains in the Navbar and Footer.

---

## 5. Pricing Calculator — Feature Spec

### 5.1 Location
Placed between the **Integrations** section and **Additional Services** section on the landing page.

### 5.2 User Inputs

| Input | Type | Description |
|---|---|---|
| **Event Duration (hours)** | Number input (min: 1) | How many hours the event runs |
| **Number of Languages** | Number input (min: 1) | How many target languages are needed |
| **Recurrence** | Dropdown / Radio | `one-time`, `monthly`, `yearly` |

### 5.3 Pricing Formula

```
Total Price = base_rate_per_hour × hours × num_languages × recurrence_multiplier
```

All values (`base_rate_per_hour`, `recurrence_multiplier`) come from `pricing.json`. The formula itself is hardcoded in the component — only the **values** come from JSON.

**Recurrence multipliers** represent how many times the event occurs in that billing cycle:

| Recurrence | Multiplier | Meaning |
|---|---|---|
| One-time | `1` | Single event |
| Monthly | `4` | ~4 sessions/month |
| Yearly | `48` | ~4 sessions/month × 12 months |

### 5.4 Output Display

Show a **live-updating price summary** as the user adjusts inputs:

```
Estimated Cost

  Base Rate:        $25.00 / hour / language
  Duration:         2 hours
  Languages:        3
  Recurrence:       Monthly (×4 sessions)
  ─────────────────────────────────────────
  Total Estimate:   $600.00 / month

  [Request a Quote →]
```

- Price updates in real-time (no submit button needed for calculation)
- "Request a Quote" button below the result links to `https://www.spf.io/request-a-quote/` (or a contact anchor)
- Show a disclaimer: *"This is an estimate. Final pricing may vary based on your specific needs."*

### 5.5 Pricing JSON File

File path: `public/data/pricing.json`

```json
{
  "currency": "USD",
  "currency_symbol": "$",
  "base_rate_per_hour_per_language": 25.00,
  "recurrence_options": [
    {
      "id": "one-time",
      "label": "One-Time Event",
      "description": "Pay once for a single event",
      "multiplier": 1
    },
    {
      "id": "monthly",
      "label": "Monthly",
      "description": "Recurring ~4 sessions per month",
      "multiplier": 4
    },
    {
      "id": "yearly",
      "label": "Yearly",
      "description": "Recurring ~4 sessions per month × 12 months",
      "multiplier": 48
    }
  ],
  "input_limits": {
    "min_hours": 1,
    "max_hours": 24,
    "min_languages": 1,
    "max_languages": 50
  },
  "disclaimer": "This is an estimate. Final pricing may vary based on your specific needs.",
  "cta_label": "Request a Quote",
  "cta_url": "https://www.spf.io/request-a-quote/"
}
```

> **Customization note:** To update pricing, only edit `pricing.json`. No code changes are needed.

---

## 6. Component Structure (Suggested)

```
/app
  /page.tsx                    ← Main landing page
/components
  /layout
    Navbar.tsx
    Footer.tsx
  /sections
    Hero.tsx
    TrustedLogos.tsx
    PainPoints.tsx
    ProductPillars.tsx
    Integrations.tsx
    PricingCalculator.tsx      ← New feature
    AdditionalServices.tsx
    FAQ.tsx
    BlogPreview.tsx
    FinalCTA.tsx
/data
  pricing.json                 ← Pricing config (loaded via fetch or import)
```

---

## 7. Pricing Calculator — UI/UX Notes

- Section has a **distinct background color** (e.g. light blue or dark) to visually separate it from adjacent sections
- Inputs are large and touch-friendly
- Price result is prominently displayed (large font, bold)
- The section includes a short headline, e.g.: *"Estimate your event cost"* and a subtext explaining what the calculator does
- Mobile responsive: inputs stack vertically on small screens
- No page reload — all calculation is client-side React state

---

## 8. Firebase Deployment

### Setup
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
```

### `firebase.json` (static export mode)
```json
{
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      { "source": "**", "destination": "/index.html" }
    ]
  }
}
```

### `next.config.js`
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true  // Required for static export
  }
}

module.exports = nextConfig
```

### Deploy Command
```bash
npm run build && firebase deploy --only hosting
```

---

## 9. Non-Functional Requirements

| Requirement | Detail |
|---|---|
| Responsive | Mobile-first, works on 320px–1440px+ |
| Performance | Images lazy-loaded, no unnecessary JS bundles |
| Accessibility | Semantic HTML, ARIA labels on inputs |
| No external state | Pricing Calculator is pure client-side |
| Easy to update | Changing `pricing.json` is the only step needed to update prices or recurrence options |

---

## 10. Acceptance Criteria

- [ ] Landing page visually matches spf.io homepage layout and content
- [ ] Pricing Calculator section is present between Integrations and Additional Services
- [ ] All three inputs (hours, languages, recurrence) work and update the price in real-time
- [ ] Pricing values and recurrence options are loaded from `pricing.json`
- [ ] Formula `base_rate × hours × languages × multiplier` is correctly applied
- [ ] "Request a Quote" CTA in the calculator result links correctly
- [ ] Disclaimer text is shown below the price
- [ ] Hero CTA "Calculate Your Price" smooth-scrolls to the calculator section
- [ ] Page is deployed and accessible on Firebase Hosting
- [ ] Page is fully responsive on mobile and desktop

---

## 11. Open Items / To Confirm

- [ ] Brand name — use "spf.io" as-is, or replace with a different name?
- [ ] Actual pricing numbers — confirm or adjust values in `pricing.json`
- [ ] Recurrence multiplier logic — confirm `monthly = ×4`, `yearly = ×48` is correct
- [ ] Should the "Request a Quote" CTA in the calculator open in a new tab or scroll to a contact form on the same page?
