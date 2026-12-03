# UNIPARC

A culture-first, immersive storefront experience for UNIPARC.

## Stack
- React 19 + TypeScript + Vite
- GSAP + ScrollTrigger for intentional motion
- Three.js reserved for selectively deployed 3D scenes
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
Connect this repository to Cloudflare Workers Builds:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

The Wrangler configuration serves `dist/` and enables SPA fallback.

## Commerce status
The current homepage is an experiential frontend foundation. Product data and remote editorial imagery are illustrative placeholders. Connect approved product catalog, photography, cart, checkout, inventory, shipping, and policy data before accepting orders.

## Accessibility and performance
- Sound is opt-in; no autoplay.
- Reduced-motion preferences are respected.
- Below-the-fold imagery is lazy-loaded.
- Heavy WebGL should be deferred and used only where it adds clear value.
