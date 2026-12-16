# AGENTS.md

## Project snapshot
- Small single-page landing site (Spanish) built with Vite + React 19 + Tailwind CSS v4. No router, backend, tests, or CI workflows in this repo.
- `README.md` is the default Vite template and is not a reliable description of this project.

## Commands
- Install: `npm install`
- Dev server: `npm run dev`
- Production build: `npm run build`
- Lint: `npm run lint`
- Preview build: `npm run preview`
- No test script is configured. Use `npm run lint` and `npm run build` as the main verification steps.

## Architecture / where to edit
- Entry: `src/main.jsx` mounts `src/App.jsx` and imports `src/index.css`.
- `src/App.jsx` is effectively the whole app: section components (`Navbar`, `Hero`, `SobreMi`, `Terapias`, `Lecturas`, `Contacto`, `Footer`) plus business/content data constants near the top (`ASSETS`, `WHATSAPP_MESSAGE`, `NAV_LINKS`, `LECTURAS`, prices, social links, payment methods).
- When changing copy, prices, contact details, or section content, update the constants at the top of `src/App.jsx` before editing JSX markup.
- Static images/files served by Vite live under `public/images/` and are referenced as `/images/...` (also in `index.html` favicon/OG tags). `src/assets/` contains unused Vite template SVGs.

## Styling / UI conventions
- Tailwind v4 is wired via `@tailwindcss/postcss` (`postcss.config.js`) and `src/index.css` contains `@import 'tailwindcss';` plus `@config '../tailwind.config.js';`.
- Theme customization is in `tailwind.config.js` (currently extends only `fontFamily.serif` with Cormorant Garamond, loaded from Google Fonts in `index.html`). Preserve this wiring when changing styles.
- Global CSS is intentionally minimal (`src/index.css` only sets smooth scroll and the `html.mobile-menu-open` overflow lock used by the mobile nav). `src/App.css` is not imported.
- Reuse existing shared class/constants (`SECTION_TITLE`, `CTA_BUTTON`, `GLASS_PANEL`) and the `AssetImage` helper for content images (supports fallback source lists/placeholders) when extending sections.

## Gotchas
- This is a real business landing page: WhatsApp number, social URLs, prices, and Spanish copy are user-facing production content—change them only when requested.
- There is no TypeScript/typecheck step; ESLint is configured for `**/*.{js,jsx}` browser code only (`eslint.config.js`).
- `dist/` is build output (gitignored).
