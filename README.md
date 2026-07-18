# BI Technology — Company Profile Website

A premium bilingual (English/Arabic) single-page company profile website for **BI Technology** (brand: **B-IT**), a Saudi technology company based in Riyadh.

## Quick Start

1. Place the required images in `assets/images/` (see below)
2. Open `index.html` in any browser

No build tools, npm, or server required. The website works directly from the filesystem.

## Required Images

Place these files in `assets/images/`:

| File | Description |
|------|-------------|
| `b-it-logo.png` | Official BI Technology logo |
| `My Photo.png` | Mezanur Maruf (Co-Founder & CTO, blue suit) |
| `faisal.jpg` | Faisal Mohammed (Founder & COO, wearing hat) |

Create `assets/images/clients/` and add client logos there. The client carousel HTML structure is ready for logo images.

## File Structure

```
index.html               # Main HTML file (open this)
assets/
  css/
    style.css            # All styles and design tokens
  js/
    main.js              # All JavaScript, translations, charts
  images/
    b-it-logo.png        # Company logo
    My Photo.png         # Mezanur Maruf portrait
    faisal.jpg           # Faisal Mohammed portrait
    clients/             # Client logos directory
```

## How to Edit Content

### Edit English Text

Open `assets/js/main.js`. Find the `translations.en` object. All English text strings are there. Search for the key name (e.g., `hero_title1`) and edit its value.

### Edit Arabic Text

Open `assets/js/main.js`. Find the `translations.ar` object. Edit the Arabic string values.

### Replace Founder Images

Replace `assets/images/My Photo.png` and `assets/images/faisal.jpg` with new portrait images. Keep the same filenames.

### Add Client Logos

1. Add logo images to `assets/images/clients/`
2. In `index.html`, find the `#clientsCarousel` div
3. Add `<img>` elements inside `.carousel-item` divs

Example:
```html
<div class="carousel-item"><img src="assets/images/clients/client-name.png" alt="Client Name" style="height:40px;width:auto"></div>
```

### Change Chart Data

Open `assets/js/main.js`. Find the `initializeCharts` function. Modify the `data` arrays and `labels` arrays for each chart.

### Change Brand Colors

Open `assets/css/style.css`. Edit the CSS custom properties under `:root`:

```css
--brand-primary: #38A1C9;
--brand-primary-light: #65C5E8;
--brand-primary-dark: #167BA3;
--brand-glow: rgba(56, 161, 201, 0.35);
```

All components use these variables and will update automatically.

### Change Fonts

The English font is **Manrope** and the Arabic font is **IBM Plex Sans Arabic**. Both are loaded from Google Fonts in `index.html`. To change them:

1. Update the Google Fonts `<link>` in `index.html`
2. Update `--font-en` and `--font-ar` in `assets/css/style.css` under `:root`

## Deployment

### cPanel / Traditional Hosting

Upload all files and folders to the `public_html` directory. No server-side processing is required.

### Vercel

```bash
npx vercel --prod
```

Or connect your Git repository to Vercel. No build command needed — deploy the static files directly.

### Netlify

Drag and drop the project folder onto Netlify Drop, or connect your Git repository. Set the publish directory to the project root. No build command needed.

### GitHub Pages

1. Push the repository to GitHub
2. Go to Settings → Pages
3. Set source to the main branch and root folder
4. Save — the site will be live at `https://username.github.io/repo-name/`

## Technology

- **HTML5** — Semantic structure with ARIA labels
- **CSS3** — CSS variables, glassmorphism, animations, responsive design
- **Vanilla JavaScript** — No frameworks required
- **Chart.js 4** — Interactive data charts (CDN)
- **Font Awesome 6** — Icons (CDN)
- **Google Fonts** — Manrope (English) + IBM Plex Sans Arabic (Arabic)

## Language System

The website defaults to English. Click **EN | العربية** in the header to switch to Arabic.

- Arabic sets the page direction to RTL
- All text, chart labels, and navigation update instantly
- The selected language is saved to `localStorage`
- No page reload is required

## Accessibility

- Semantic HTML5 landmarks
- Correct heading hierarchy (h1 → h2 → h3)
- Keyboard-navigable navigation
- Visible focus styles
- ARIA labels on interactive elements
- Sufficient color contrast
- Alt text on all images
- `prefers-reduced-motion` support
- 44px minimum touch targets on mobile

## Responsive Breakpoints

The website is tested and designed for:

- 320px, 375px, 480px (mobile)
- 768px (tablet)
- 1024px (small desktop)
- 1280px, 1440px, 1920px (large screens)

## Sections

1. Hero — Full-viewport with animated rings
2. Statistics — 8 animated counter cards
3. Our Story — Company history + visual timeline
4. Mission & Vision — Large glass cards
5. Values — 8 icon cards
6. Services — 9 interactive service cards
7. Why B-IT — 6 advantage cards
8. Products — 4 primary + 2 secondary product cards
9. Flagship Projects — 5 project cards
10. Client Impact — 5 metric cards
11. Charts — 3 Chart.js charts (line, 2x doughnut)
12. Technology Stack — 5-category tech grid
13. Industries — 12 industry cards
14. Leadership — 2 leader portrait cards
15. Founder Message — Quote with image
16. Clients — Horizontal logo carousel
17. Partners — 3 partner cards
18. Locations — 3 location cards
19. Vision 2030 — Text + 4 goal cards
20. CTA — Call to action with modal
21. Footer — Logo, navigation, locations, copyright

## License

© BI Technology. All rights reserved.
