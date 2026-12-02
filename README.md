# Sassy Salon — Angular

An Angular (v17, standalone components) rebuild of the Sassy Salon single-page site,
with real client-side routing instead of the original JS `goPage()` page-switcher.

## Pages / Routes
- `/` — Home
- `/about` — About
- `/services` — Services (search + category nav, data-driven)
- `/gallery` — Gallery (filterable)
- `/brands` — Brands
- `/bridal` — Bridal packages (selecting a package pre-fills the appointment form)
- `/testimonials` — Reviews
- `/faq` — FAQ accordion
- `/contact` — Contact form
- `/appointment` — Booking form that opens WhatsApp with the details pre-filled

## Run it

```bash
npm install
npm start        # ng serve, http://localhost:4200
npm run build     # production build -> dist/sassy-salon-angular
```

## Notes
- Same visual theme (colors, Playfair Display / Jost fonts, card/button styles) as the original HTML, ported to `src/styles.scss` as global CSS variables + utility classes, with component-scoped styles for layout details.
- The salon logo/hero photo (originally an inline base64 PNG) was swapped for a simple emoji-in-a-circle mark to keep the source lightweight — drop a real logo into `src/assets` and reference it from `HeaderComponent` / `HomeComponent` to restore it.
- Service, brand and gallery data live in `src/app/data/*.ts` — edit those files to add/change listings (prices currently show `₹ ---` placeholders, same as the original).
- WhatsApp number used throughout: `+91 99307 31407` — update in each component if needed.
