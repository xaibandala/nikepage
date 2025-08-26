# Nike Shoes — Modern Business Landing Page (React + Tailwind CSS)

A responsive, animated landing page for a Nike-themed shoe store built with React, Vite, and Tailwind CSS.

## Features
- Sticky navbar with active-link highlight and smooth scrolling
- Hero section with bold headline, CTA, and background art
- Dynamic products grid (mapped from `src/data/products.js`) with ratings and hover effects
- Testimonials with star ratings (data from `src/data/testimonials.js`)
- About/brand story section with background image overlay
- Footer with social links and newsletter signup
- Mobile sticky "Shop Now" button
- Accessible: semantic HTML, alt text, focus rings
- Animations: subtle fade-in and hover scale/shadows

## Tech Stack
- React 18 + Vite
- Tailwind CSS 3

## Getting Started
1) Install dependencies
```bash
npm install
```

2) Start the dev server
```bash
npm run dev
```
Open the URL shown in the terminal (e.g., http://localhost:5173).

3) Build for production
```bash
npm run build
```

## Project Structure
```
nikepage/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ Products.jsx
│  │  ├─ Testimonials.jsx
│  │  ├─ About.jsx
│  │  └─ Footer.jsx
│  ├─ data/
│  │  ├─ products.js
│  │  └─ testimonials.js
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
└─ package.json
```

## Tailwind & Design Notes
- Colors customized in `tailwind.config.js` (e.g., `nikeBlack`, `nikeRed`).
- Global smooth scroll set in `src/index.css`.
- Custom animation `animate-fade-in-up` configured in Tailwind theme.

## Data
- Products are defined in `src/data/products.js` with fields: `id`, `name`, `price` (USD base), `image`, `rating`.
- UI displays prices in Philippine Peso (PHP) with a static conversion in `Products.jsx`:
  - Default rate: 1 USD ≈ ₱58 (change in code as needed).

## Accessibility
- Images include descriptive `alt` text.
- Buttons/links use `aria-label` where appropriate.
- Focus styles rely on Tailwind rings (e.g., `focus:ring-2`).

## Customization
- Update sections/components under `src/components/`.
- Change color palette or typography in `tailwind.config.js`.
- Replace Unsplash image URLs in `products.js`/`About.jsx` as desired.
- Adjust currency rate or implement a formatter utility for live FX rates.

## Troubleshooting
- If you see a blank page, check browser devtools console for runtime errors.
- Ensure all components imported in `src/App.jsx` exist.
- Run `npm install -D @vitejs/plugin-react` if Vite complains about missing React plugin.

## License
This project is for educational/demo purposes. Replace Nike brand assets/marks with your own branding for production use.
