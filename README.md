# PAVI — pavijewellery.com

Pure 316L stainless steel daily-wear jewellery. Built with **Next.js (App Router) + Tailwind CSS**, deployed on **Netlify**.

> Brand line: *Jewelry that keeps up.* · PAVI means **pure**.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.js        # fonts (Cormorant, Jost, Parisienne) + SEO metadata
  globals.css      # design tokens, animations, helper classes
  page.js          # homepage
  about/page.js    # founder story
components/         # AnnounceBar, Nav, Hero, TrustStrip, PurePromise,
                    # ProductGrid, Reviews, FounderNote, TrustBadges,
                    # Newsletter, Footer, Jewels (SVGs)
lib/
  products.js      # product catalog data
```

## Design system

Champagne gold + soft rose, feminine & luxe. Tokens live in `tailwind.config.js`
and `app/globals.css`. Reference mockup: `../pavi-samples/6-signature.html`.

## Deploy (Netlify)

1. Push this folder to a Git repo.
2. Connect the repo in Netlify — `netlify.toml` configures the build.
3. Point `pavijewellery.com` DNS to Netlify.

## TODO before launch

- [ ] Replace placeholder product data & SVG icons with real photography
- [ ] Replace placeholder reviews with **real** customer reviews (do not ship fake ones)
- [ ] Wire payments (Razorpay/Cashfree), shipping (Shiprocket), GST invoicing
- [ ] Add cart + checkout
- [ ] Add founder photo on the About page
