# Responsive SaaS Pricing Cards

A clean, modern, mobile-first SaaS pricing card component built purely with **HTML, CSS, and vanilla JavaScript** — no frameworks, external libraries, icon packages, or build step required.

## Features

- **Three Commercial Pricing Tiers**
  - **Starter** — `₹499/mo` (or `₹399/mo` billed `₹4,788/year`, save `₹1,200`)
  - **Pro** *(Popular, visually highlighted)* — `₹999/mo` (or `₹799/mo` billed `₹9,588/year`, save `₹2,400`)
  - **Business** *(Best Value ribbon in teal)* — `₹2,499/mo` (or `₹1,999/mo` billed `₹23,988/year`, save `₹6,000`)
- **Non-clipping Floating Ribbons** — "Popular" and "Best Value" pill badges sit centered on the card's top border with dedicated vertical spacing so they never overlap text or clip on any screen size.
- **Data-Driven Billing Toggle** — Switch between Monthly and Yearly billing smoothly without page reloads. All prices, billing notes, and savings live in HTML `data-*` attributes instead of being hard-coded in JavaScript.
- **Smooth Animations & Reduced Motion Support** — Price changes slide and fade smoothly, cards lift with `transform: translateY()` and `scale()` on hover, and everything respects `prefers-reduced-motion: reduce`.
- **Keyboard & Screen-Reader Accessible**
  - Real `<button role="switch" aria-checked="...">` with `Enter`, `Space`, and `ArrowLeft`/`ArrowRight` support.
  - Visible `:focus-visible` focus rings on all interactive elements.
  - Live-region announcements (`aria-live="polite"`) when switching billing periods or selecting a plan.
- **Mobile-First Responsive Layout**
  - **Mobile (`320px+`):** 1 column with **Pro** shown first via CSS `order`, zero horizontal scroll.
  - **Tablet (`640px+`):** 2 columns with **Pro** spanning the top row and Starter + Business side-by-side below.
  - **Desktop (`1024px+`):** 3 balanced columns in Starter, Pro, Business order.
- **Zero External Dependencies** — Crisp inline SVG check/cross icons and native system fonts ensure instant offline loading.

## Folder Structure

```text
Responsive Product Pricing Cards/
├── index.html   # Semantic HTML markup, inline SVG icons, and data-* pricing attributes
├── style.css    # Design tokens, mobile-first Grid/Flexbox layout, hover lift & animations
├── script.js    # Accessible billing toggle logic, animations, and selection toast
└── README.md    # Project documentation and learning guide
```

## How to Run

1. **Direct file open:** Double-click `index.html` to open it in any modern browser.
2. **Optional local server** (useful for testing in dev tools or mobile devices on your network):
   - With VS Code: install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.
   - With Python:
     ```bash
     python -m http.server 5500
     ```
     Then visit `http://localhost:5500`.

## What You Can Learn From This Project

1. **CSS Custom Properties (`:root` variables):** Centralize colors, spacing, radii, shadows, and easing curves for consistent theming and quick updates.
2. **Mobile-First Responsive Design:** Start with a clean single-column layout, reorder elements for mobile priority using CSS `order`, then enhance progressively with `min-width` media queries and `clamp()`.
3. **Keeping Buttons & Prices Aligned:** Use `display: flex; flex-direction: column;` on cards with `flex: 1` on the feature list so every CTA button locks to the exact same baseline, plus `font-variant-numeric: tabular-nums` so numbers never jitter horizontally.
4. **Separating Data from Logic:** Store plan figures inside HTML `data-*` attributes and read them via `element.dataset` in JavaScript. Format currency cleanly with `Intl.NumberFormat("en-IN")`.
5. **Accessible Custom Switches:** Build toggles with a native `<button type="button" role="switch" aria-checked="false">`, style focus states using `:focus-visible`, and announce changes using `aria-live="polite"`.
6. **Smooth CSS Animation Restarts:** Force a browser reflow (`void el.offsetWidth`) before re-applying a keyframe class, guard timers against rapid clicks, and honor `prefers-reduced-motion` in both CSS and JS.
7. **Overflow-Safe Badges:** Use `overflow: visible` on cards with `padding-top` on the grid container so floating ribbons never clip or collide with neighboring cards.
