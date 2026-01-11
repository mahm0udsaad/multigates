# Build “Multi Gates” Bearings Website (Egypt)

You are an AI developer working in this repo under `website/` (Next.js App Router). Build a **mobile-first** website for **Multi Gates** (Egyptian bearings company) based on the client requirements summarized from the email thread exported as `Gmail - FW_ Egypt.pdf`.

This file is the **implementation prompt**. Follow it as the source of truth.

---

## Non‑negotiable requirements

- **Mobile-first UI/UX**: design for phones first, then enhance for desktop.
- **Arabic + RTL by default**: the entire UI is Arabic and right‑to‑left.
- **Products navigation must be fast**:
  - mobile: full‑screen products menu sheet with search
  - desktop: hover mega-menu
- **Image-first products browsing**: clicking a bearing category shows the correct image.
- **Catalogs are view-only**: browsable on the page, **no download button**.
- **Certificates are view-only**: no download button; add deterrence (watermark, etc.).
  - Important: do **not** claim screenshots are fully preventable (OS-level).

---

## Assets (must use)

The folder `fwegypt/` will be moved to:

- `website/public/fwegypt/`

All product/category images must load from `/fwegypt/...` paths.

### Asset coverage vs requirements (already available)

These requirements have matching images in `fwegypt/` and must be implemented as “click → show image”:

- Deep Groove Ball Bearings
- Axial Deep Groove Ball Bearings
- Angular Contact Ball Bearings
- Spindle Bearings
- Self‑Aligning Ball Bearings
- Four‑point contact ball bearings
- Spherical roller bearings
- Axial Spherical Roller Bearings
- Cylindrical roller bearings
- Full‑complement cylindrical roller bearings
- Axial cylindrical roller bearings
- Tapered roller bearings (multiple variants exist)
- Matched tapered roller bearings
- Tapered roller bearings in inch sizes
- Needle bearings / Needle roller bearings (multiple variants exist)
- Crossed roller bearings

### Missing / unclear assets (don’t invent; handle gracefully)

Implement UI for these menu items, but if images are missing, show a placeholder “image coming soon” state:

- Barrel-shaped bearings (missing image)
- Clamping sleeves (missing image)
- Rolling elements images:
  - Balls
  - Cylindrical rollers
  - Needle rollers
  - Barrel rollers
- Plain bearings image is unclear (only “Spherical plain bearings” exists)

---

## Required sitemap (routes)

Implement these pages (App Router):

- `/` Home
- `/about` About Multi Gates
- `/products` Products hub (search + sections)
- `/products/brands` Brands list
- `/products/brands/[brand]` Brand page (category grid)
- `/products/brands/[brand]/[category]` Category page (image + details)
- `/catalogs` Catalogs (view-only)
- `/certificates` Certificates (view-only)
- `/bearing-finder` Bearing Finder / “Calculation service” (UI + placeholder logic)
- `/contact` Contact

---

## Global layout & components (must build)

### RTL / Arabic

- Set `<html dir="rtl" lang="ar">`.
- Use an Arabic-friendly font and ensure spacing/alignment works in RTL.
- Numbers/phone formatting should still be readable in Arabic UI.

### Header / Navigation

- **Header**:
  - Brand/logo left in RTL context (visually right-aligned layout)
  - Primary nav: Home / About / Products / Catalogs / Certificates / Bearing Finder / Contact
- **Products menu**:
  - Desktop: hover mega-menu
  - Mobile: full-screen sheet (bottom sheet or full overlay)
  - Include search input for products/categories/brands

### Sticky mobile CTA

On mobile, show sticky actions:

- WhatsApp
- Call

(Phone numbers will be filled from a config object; don’t hardcode if possible.)

---

## Products menu structure (must match client text)

When user opens Products menu, show these groups:

### Products → Brands

- NTN
- SNR
- BOWER
- KSM
- QUAVAL
- DKF
- KINEX
- STC‑STEYR
- TIMKEN
- JIB

### Products → Rolling elements

- Balls
- Cylindrical rollers
- Needle rollers
- Barrel rollers

### Products → Other products

- Rod ends
- Slewing rings
- Track rollers, yoke-type and stud-type track rollers
- Spherical plain bearings
- Plain bearings

### Products → Accessories

- Sleeves
- Withdrawal sleeves
- Clamping sleeves

### Products page section → Bearings Segments

On `/products`, include a “Bearings Segments” section with:

- Industry
- Railway
- Automotive
- Retail
- Trading Sector

---

## Product data model (required)

Create a single source of truth dataset (JSON/TS) used by menu + pages:

- `brands[]`:
  - `name` (English brand name)
  - `slug`
  - `categories[]`:
    - `name_en` (as in client list)
    - `name_ar` (Arabic UI label; keep consistent across UI)
    - `slug`
    - `image` (path under `/fwegypt/…` if available; else `null`)
    - `description_ar?`
    - `gallery?` (optional if multiple variants exist)

Also create collections for:

- `rollingElements[]`
- `otherProducts[]`
- `accessories[]`
- `segments[]`

---

## Category pages (“click → show image”)

For `/products/brands/[brand]/[category]`:

- Display:
  - Arabic title (primary) + optional English subtitle
  - the category image (from `/public/fwegypt`)
  - a short Arabic description (can be placeholder text until client provides copy)
  - CTA: WhatsApp / Call / Request Quote

If the image is missing:

- Show a clear “Image coming soon” placeholder (Arabic).

---

## Catalogs (view-only)

Client requires catalogs to be browsable on page **not downloadable**.

Catalog list (must exist in UI even if files aren’t provided yet):

- NTN catalog
- SNR catalog
- Bower catalog
- BCA catalog
- KSM catalog
- QUAVAL catalog
- DKF catalog
- KINEX catalog
- TIMKEN catalog
- STC‑STEYR catalog
- JIB catalog

Implementation:

- Build `/catalogs` page UI with catalog cards and a “view” action.
- If PDFs are not yet present, show “coming soon”.
- When PDFs are present later, embed them in-page (and avoid adding download UI).

---

## Certificates (view-only + deterrence)

Certificates required in UI:

- KSM
- NTN
- QUAVAL
- DKF
- STC‑STEYR

Implementation:

- Build `/certificates` page with certificate cards and in-page viewer placeholder.
- Add deterrence UI (watermark overlay) when content exists.
- Do not state “screenshots are disabled”; do not promise that.

---

## Bearing Finder / “Calculation service”

Client requirement:

- Visitor enters bearing **type + dimensions** to get a **bearing number** (“calculation associated with our brand”).

Implement now:

- A complete form UI:
  - bearing type (dropdown)
  - ID / OD / Width inputs
  - submit button
- Results panel UI:
  - show result(s) area
  - CTA: WhatsApp / Request Quote

Logic:

- Implement placeholder logic with a clear message:
  - “We need the client’s calculation rules / database to return exact bearing numbers.”

---

## Content (company info placeholders to include)

Add contact fields in a config (Arabic labels):

- Office address (Cairo)
- Showroom address
- Phone(s)
- WhatsApp

---

## Acceptance criteria (definition of done)

- All routes above exist and render without errors.
- UI is **Arabic + RTL** everywhere.
- Products menu matches the requested structure and works on mobile + desktop.
- Brand/category pages render from the dataset; clicking categories shows the correct images from `/public/fwegypt`.
- Catalogs and Certificates pages are **view-only** in UI (no download button).
- Bearing Finder page exists with form + placeholder result behavior.
- Mobile sticky WhatsApp/Call actions exist across the site.

---

## Open questions (do not block build; implement placeholders)

1. Are Rolling Elements meant to open image pages, or are they text-only items?
2. Provide missing images: Barrel-shaped bearings, Clamping sleeves, Plain bearings (if distinct).
3. Provide catalogs PDFs + preferred viewer style.
4. Provide certificates files and confirm if public or protected access.
5. Provide bearing calculation rules/database.

