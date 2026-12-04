# UNIPARC

A culture-first, obsidian-and-bone editorial storefront for UNIPARC.

## Stack
- React 19 + TypeScript + Vite
- Lenis + GSAP ticker + ScrollTrigger for inertial scroll choreography (`lerp: 0.085`)
- GSAP reveal timelines using `expo.out` and `power4.inOut`-family easing
- Three.js hero image ripple shader with pointer displacement; render loop pauses outside the viewport
- Web Audio `AnalyserNode` drives the header micro-meter while sound remains opt-in
- Cinematic counter/curtain loader, masked hero typography, scrubbed culture parallax, pinned desktop narrative, product hover states, magnetic cursor pill and velocity-responsive marketplace strip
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

The `uniparcv2` Worker is deployed on its `workers.dev` address. An attempt to attach `uniparc.in` and `www.uniparc.in` as routes failed because the Cloudflare account used by this deployment does not contain the `uniparc.in` zone (Cloudflare error 10083). To bind the custom domain, use the Cloudflare account that owns the `uniparc.in` zone, update `CLOUDFLARE_ACCOUNT_ID` and ensure the token has Workers Scripts edit, Zone read, and Workers Routes edit permissions. Keep the `workers.dev` endpoint enabled until the custom-domain route succeeds. Do not paste API tokens into chat.

## Commerce and asset status
Product names, prices, color options and marketplace search destinations are centralized in `src/data/products.ts`. Amazon and Flipkart links currently open drop-specific searches, not verified product SKU pages. Current repository imagery is editorial/product-showcase photography; dedicated front/back garment views and color-specific product photography are still needed for fully accurate gallery swaps and colorway previews. Size chart values are fit-guide placeholders and should be checked against production samples.

The site header and footer use `public/assets/UNIPARC LOGO.svg` as the logo source.

## Accessibility and performance
- Sound is opt-in; no autoplay.
- Reduced-motion preferences bypass Lenis/GSAP choreography and disable WebGL.
- Product and collection images are lazy-loaded.
- Motion uses transform, opacity and clip-path where practical; GSAP is configured for a 60fps cadence, but actual frame rate must be profiled on representative devices.
- Product drawer uses an eased clip-path entrance and reverse exit; marketplace marquee responds to ScrollTrigger velocity.
- Three.js and GSAP are split into dedicated build chunks.
