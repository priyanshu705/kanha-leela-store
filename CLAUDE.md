# Project: Kanha Leela Store (Next.js 16 App Router)

@AGENTS.md

- Audience: India, mobile-first (₹10–15k Android). Hindi default (`/hi`), English (`/en`). Routes live under `src/app/[lang]`.
- Commerce: COD only for now. ₹49 COD fee. Orders must go to `pending_confirmation` and be confirmed on WhatsApp before dispatch (backend TODO in `src/components/Commerce.tsx` CheckoutPage).
- Design: the animated leela hero is the one memorable element; other sections stay calm. Theme tokens are CSS variables keyed on `.site[data-theme]` in `globals.css`.
- 2D scenes (`Scenes.tsx`) are code-drawn placeholders for AI video loops. Keep scene animation in CSS (cheap on phones); GSAP is only for intro + scroll parallax and respects reduced motion.
- Hotspot x/y are % of the Kanha figure box (viewBox 0 0 300 340) and live in `src/lib/catalog.ts`.
- Product and price content must stay in server-rendered HTML; hotspots are real buttons.
- Devotional rules: canonical iconography (shyam skin, mor pankh, pitambar, bansuri, tilak), no modern objects, no deity images on footwear/doormats/underwear, AI scenes labelled.
- 3D: procedural R3F models in `src/components/three/` (no GLB), lazy-loaded via `Lazy3D.tsx`, paused off-screen, 2D SVG fallback without WebGL.
- Product photos: only freely licensed (credit in `photos` in `catalog.ts`) or the client's own. Never copy other stores' photos or descriptions.
