# Tru Bond Back Cleaning Melbourne

## Current State
- 5-page React website: Home, Services, About, FAQ, Contact
- TanStack Router with routes: /, /services, /about, /faq, /contact
- Layout with sticky nav, footer with service areas listed as plain text
- HomePage has Services section, FAQs, testimonials, hero
- No dedicated suburb/service-area pages exist

## Requested Changes (Diff)

### Add
- 10 dedicated suburb pages (one per Melbourne suburb already in the service areas list):
  1. /suburbs/melbourne-cbd
  2. /suburbs/southbank
  3. /suburbs/st-kilda
  4. /suburbs/richmond
  5. /suburbs/fitzroy
  6. /suburbs/carlton
  7. /suburbs/south-yarra
  8. /suburbs/prahran
  9. /suburbs/toorak
  10. /suburbs/brunswick
- Each suburb page must have:
  - ~400 words of unique, semantically optimised content
  - Australian English, active voice, readable by a 10-year-old
  - Unique `<title>` tag (via Helmet-style useEffect on document.title)
  - Unique `<meta name="description">` (via useEffect on document head)
  - Canonical meta tag
  - LocalBusiness JSON-LD schema for that suburb
  - Structured headings (H1, H2, H3 with suburb-specific keywords)
  - Hero image with branded alt text
  - Key features list / "Why us in [Suburb]" checklist
  - CTA buttons (Get Free Quote + WhatsApp)
  - Internal link back to home page and to /contact
- A shared `SuburbPage` component to avoid duplication (each suburb passes its own data)
- A "Service Areas" section on the HomePage linking to each suburb page for SEO internal linking
- Footer service areas updated to link to suburb pages instead of plain text

### Modify
- `App.tsx`: add suburb routes (one route per suburb or a dynamic route /suburbs/:suburb)
- `HomePage.tsx`: add a "We Cover These Melbourne Suburbs" section with internal links to suburb pages
- `Layout.tsx`: update footer service areas to be clickable links to suburb pages

### Remove
- Nothing removed

## Implementation Plan
1. Create `src/pages/suburbs/suburbData.ts` — suburb metadata (slug, name, headline, description, keywords, content blocks)
2. Create `src/pages/suburbs/SuburbPage.tsx` — shared suburb page component that renders from suburb data
3. Create `src/pages/suburbs/index.ts` — exports all suburb pages
4. Update `App.tsx` — add 10 suburb routes
5. Update `HomePage.tsx` — add internal-linking "Service Areas" section
6. Update `Layout.tsx` — footer links to suburb pages
