# UNIPARC

A culture-first, industrial-metallic storefront for UNIPARC.

## Stack
- React 19 + TypeScript + Vite
- GSAP + ScrollTrigger for scroll choreography
- Three.js chrome artifact with Web Audio analyser response
- Cloudflare Workers Static Assets

## Local development
```bash
npm install
npm run dev
```

## Validation
```bash
npm run typecheck
npm run build
```

## Cloudflare deployment
GitHub Actions deploys `main` to the Cloudflare Worker named `uniparcv2`, matching the Cloudflare Builds project shown in the dashboard. The workflow runs typecheck, builds `dist/`, then runs Wrangler deploy.

Add repository Actions secrets under **Settings → Secrets and variables → Actions**:
- `CLOUDFLARE_API_TOKEN` — token with Workers Scripts edit and account permissions needed for deployment
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID

Wrangler is configured to bind both `uniparc.in/*` and `www.uniparc.in/*` to `uniparcv2` during deployment. DNS for the hostnames must exist in the `uniparc.in` Cloudflare zone and be proxied through Cloudflare. The deploy token needs Workers Scripts edit plus Zone read and Workers Routes edit permissions to manage these routes. Do not paste API tokens into chat.

## Commerce and asset status
Product names, prices, color options and marketplace search destinations are centralized in `src/data/products.ts`. Amazon and Flipkart links currently open drop-specific searches, not verified product SKU pages. Current repository imagery is editorial/product-showcase photography; dedicated front/back garment views and color-specific product photography are still needed for fully accurate gallery swaps and colorway previews. Size chart values are fit-guide placeholders and should be checked against production samples.

The uploaded official logo `public/assets/UNIPARC Logo.png` is used in the sticky header and footer. A generated SVG lockup remains in the assets folder but is not used for the site logo.

## Accessibility and performance
- Sound is opt-in; no autoplay.
- Reduced-motion preferences are respected.
- Product and collection images are lazy-loaded.
- Three.js and GSAP are split into dedicated build chunks.
