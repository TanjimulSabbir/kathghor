# Kathghor — Next.js 16 + Tailwind

Original static HTML converted into a clean, componentized Next.js 16 (App Router) project.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.tsx              Fonts, metadata, and ALL global chrome (TopBar, Header, MegaNav,
                           Footer, FloatingWhatsApp) + CartProvider/ProductModalProvider —
                           this is why every page below shares the same header/footer.
  page.tsx                Homepage: Hero, TrustStrip, CategoryTiles, ProductGrid, WhatsAppBanner
  shop/page.tsx            /shop — "All Furniture" nav link destination
  category/[slug]/page.tsx /category/dining-table, /category/sofa, etc. — every mega-nav
                           dropdown item routes here (see categoryPages in lib/data.ts)
  gallery/page.tsx         /gallery — "Photo Gallery" nav link destination
  login/page.tsx           /login — sign-in page, linked from the header's "Sign in" icon
  globals.css              Tailwind layers + tiny global bits (.wrap, .btn-primary, .reveal)
components/
  TopBar, Header, MegaNav, MobileDrawer   → header area (MegaNav/MobileDrawer use next/link
                                             so dropdown + mobile-menu items navigate to real pages)
  Hero, TrustStrip, CategoryTiles         → homepage sections
  ProductGrid, ProductCard                → products grid; ProductGrid takes optional
                                             title/products props so shop & category pages reuse it
  ProductModal.tsx, ProductModalProvider.tsx  → clicking a ProductCard opens this modal with
                                                 the full description/material/dimensions
  WhatsAppBanner, Footer, FloatingWhatsApp
  CartProvider.tsx    Tiny React context so the header cart badge updates when "Add to Cart" is clicked
  Reveal.tsx          Scroll-in animation wrapper (IntersectionObserver), replaces the old vanilla JS
  WhatsAppIcon.tsx     Shared SVG icon
lib/
  data.ts             ALL content lives here: nav links, categoryPages (slug→page), products
                       (with description/material/dimensions for the modal), site details
tailwind.config.ts     ALL design tokens live here: colors, fonts, radii, shadows
```

## Product details modal

Clicking anywhere on a `ProductCard` (image or title) calls `openProduct(product)` from
`ProductModalProvider` and `ProductModal` renders on top of the page — no route change.
The "Add to Cart" button inside the card stops propagation, so clicking it doesn't also open
the modal. Closes on Escape, backdrop click, or the ✕ button.

## Category pages

`lib/data.ts` has a `categoryPages` array (slug + title + parent) that
`app/category/[slug]/page.tsx` reads via `generateStaticParams`, so every dropdown link
in the mega nav (Dining Table, Sofa, Office Chair, …) is a real, statically-generated page.
Products aren't tagged by category yet, so each category page currently shows the full
catalogue — add a `category` field to `Product` in `lib/data.ts` and filter in that page
once you have real per-category product data.

## Theming — the one file to edit

`tailwind.config.ts` is the single source of truth for the whole visual identity.
No component ever hardcodes a hex color — they all use token names like
`bg-primary`, `text-ink-soft`, `border-line`, `bg-whatsapp`, `shadow-card`, etc.

To re-theme the site (change the accent color, swap fonts, adjust radii), edit
**only** `tailwind.config.ts`:

```ts
colors: {
  primary: {
    DEFAULT: "#B4633B", // ← change this, entire site's accent updates
    deep: "#95502F",
  },
  ...
}
```

## Content — the other file to edit

`lib/data.ts` holds every piece of copy: products (with SKU, price, sale badge),
nav categories, trust-strip items, shop-by-room categories, and site-wide
details (phone, WhatsApp link, email, address). Add a product by adding one
object to the `products` array — no JSX editing needed.

## Notes

- Images are served via `next/image` from `images.unsplash.com` (already
  whitelisted in `next.config.ts` under `images.remotePatterns`). Swap in your
  own product photos there, or add your own image domain.
- Update the placeholder `+8801XXXXXXXXX` WhatsApp number and phone/address in
  `lib/data.ts` (`siteConfig`) before going live.
- Cart is a demo in-memory counter (`CartProvider`), matching the original
  static page's behavior — wire it to real cart logic when ready.
