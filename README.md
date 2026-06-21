# PUNB — Live Mockup

A static, animated, responsive recreation of the PUNB website, built as plain
HTML / CSS / JavaScript so it can be hosted on **GitHub Pages** with zero build step.

## Pages
- `index.html` — Homepage (hero slider, infinitely-looping "Product and Services" carousel with
  real photos and a teal hover effect — 4 cards visible by default, news grid with real photos,
  sliding success story with real photo, teal CTA band with real photo linking to the directory)
- `rakan-usahawan.html` — Rakan Usahawan directory page:
  - Pink page banner + State/Industry/Company filter bar
  - 3 featured highlight cards
  - **Entrepreneur directory** with a working **industry facet sidebar** (checkbox filters with
    live counts, search-within-filter, "show all 37 industries" toggle, removable filter chips)
  - Directory cards as calm, theme-tinted cards with a coloured side strip — no photos, icons,
    or numbering
  - Pagination + closing CTA band

## Accessibility panel
Click the accessibility icon in the header (next to the EN button) on **either page** to open a
full accessibility panel:
- **Display Adjustments** — Content Scaling, Font Size, Line Height, Letter Spacing, each with
  −/+ steppers
- **Quick Toggles** — Invert Colors, Monochrome, Dark Contrast, Light Contrast, Low/High
  Saturation, Highlight Links, Highlight Headings, Screen Reader (enhanced focus outlines), Read
  Mode
- Settings are saved to `localStorage` and persist across both pages

## Files
```
index.html
rakan-usahawan.html
README.md
assets/
  css/styles.css
  js/main.js
  img/
    logo.png
    favicon.png
    herobanner.png
    business-financing.png
    entrepreneur.png
    prosper-hartanah.png
    special-incentives.jpg
    banner-visit-directory.png
    ikhlas-resmi.png
    news-1.png
    news-2.png
    news-3.png
    news-4.png
```

## Deploy to GitHub Pages
1. Create a new repository (e.g. `PUNB`) on GitHub.
2. Go to the repo page → **Add file → Upload files**.
3. Drag in `index.html`, `rakan-usahawan.html`, and the whole `assets` folder
   (keep the folder structure — `assets/css`, `assets/js`, `assets/img`).
4. Commit the changes.
5. Go to **Settings → Pages**, set the source branch to `main` (or `master`) and folder to `/ (root)`.
6. Your site will be live at `https://<your-username>.github.io/PUNB/`.

If you update the CSS/JS, just re-upload `assets/css/styles.css` or `assets/js/main.js`.
Hard-refresh (Cmd/Ctrl+Shift+R) after deploying to clear the browser cache.

## Notes
- "Product and Services" cards: hovering now zooms the photo in (scale 1.18, smooth easing) and
  shifts the dark overlay behind the text to the brand's teal/turquoise colour, replacing the old
  card-lift + black-overlay hover.
- Main nav "Utama" renamed to "Home" (desktop and mobile menu).
- The "Visit The Directory" button in the teal CTA band now links to `rakan-usahawan.html`.
- "Product and Services" carousel shows 4 full cards by default on standard desktop widths, with
  arrows centered and a genuine infinite loop (cloned cards before/after, seamless wrap).
- The accessibility trigger icon is the official Tabler "accessible" icon.
- Favicon (`favicon.png`) keeps the logo's original aspect ratio centered on a transparent square
  canvas, instead of squishing it.
- News & Announcements cards show your 4 real photos instead of placeholder icons.
- The "Products and Services by Rakan Usahawan PUNB" CTA band uses your banner photo as a
  full-bleed background, with a teal gradient overlay layered on top purely to keep the text
  readable at any screen size.
- The Success Story panel shows your Ikhlas Resmi photo directly (heading is baked into the image).
- The directory filter sidebar actually filters the visible sample cards by industry (client-side,
  no backend) — try checking "Health Services" to see it in action.
