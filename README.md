# Kunesbay Kazyna — personal portfolio

Frontend-only portfolio in English, Kazakh and Russian: Home, Education, Projects, About, and Plans & Contact. No authentication, database, API keys, analytics, or form storage. The contact form opens the visitor's email application and does not send mail itself. Only the language preference is saved in localStorage.

## Commands
`bun install` (or `npm install`), `bun run dev`, `bun run build` (or `npm run build`), `bun run test`.

## Structure
- `src/routes`: five TanStack file-based pages and shared root.
- `src/components/portfolio`: layout, animated views, project filters, keyboard-accessible gallery, contact form.
- `src/i18n/{en,kk,ru}.ts`: all visible copy, alt text, labels and metadata.
- `src/assets/images`: CDN pointers to compressed supplied JPEG photos, preserving original image stems.
- `src/styles.css`: near-black / hot-pink semantic design system and reduced-motion rules.
- `src/test`: routing and contact-rule tests.

## Hosting and scope
The Lovable workspace requires TanStack Start rather than HashRouter. Page URLs are `/education`, `/projects`, `/about`, and `/contact`. The standard build targets Lovable hosting; an arbitrary static-hosting `dist` export is not configured. Deep links work on Lovable without rewrite files. Six photos were received; IMG_3629.jpg can be added when supplied. Uploaded photo contents take precedence over the approximate descriptions in the brief.

## Dependency licenses
React, React DOM, TanStack Router/Start/Query, Tailwind CSS, Framer Motion, Radix UI, Lucide React, Vite, Vitest, clsx, class-variance-authority and tailwind-merge use MIT licenses. TypeScript uses Apache-2.0. The scaffold retains its existing UI packages; this portfolio adds only Framer Motion. Manrope is licensed under the SIL Open Font License. Photographs remain the owner's supplied material, not a licensed stock library.

## Accessibility and privacy
Semantic landmarks, one heading per page, skip link, visible focus rings, translated labels, keyboard lightbox controls, focus trap and reduced-motion support. No phone, address, ID, birthdate, grades or documents are published.
