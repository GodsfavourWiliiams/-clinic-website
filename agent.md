# Clinic website contributor rules

## Development

- Use the Node version in `.nvmrc` and the pnpm version in `package.json`. Install with `pnpm install --frozen-lockfile`.
- Manage dependencies with pnpm and commit `pnpm-lock.yaml` alongside dependency changes. Keep a single lockfile.
- Use lowercase kebab-case for file and directory names, including components, pages, scripts, tests and assets. Keep required filenames such as `README.md` and `AGENTS.md`. Use PascalCase for React component identifiers.
- Keep changes focused. Preserve existing routes, content, and responsive behavior unless the task calls for a change.
- Use strict TypeScript, type-only imports, and function components. Put shared UI in `src/components/` and page views in `src/pages/`.
- Keep shared clinic content in `src/data/clinic-data.ts` and navigation in `src/data/navigation.ts`. Reuse the theme tokens in `src/index.css`.

## Layout and motion

- Align navbar, hero and footer content with `w-[90%] max-w-350 mx-auto`. Keep full-width backgrounds on their outer wrappers and avoid extra horizontal padding on the aligned containers.
- Load Tailwind through the stylesheet link in `index.html` so the initial HTML renders with styles. Keep the navbar and hero photo still on mount. Animate the hero text and form once in CSS, without replaying the entrance on hydration.
- Use Framer Motion for interactions, GSAP for scroll sequences and Lenis for smooth scrolling. Respect reduced motion, keep content available before JavaScript runs and clean up listeners and animations.

## Search and sharing

- Read the site name, public URL and profiles from `src/data/site.ts`. Keep demo builds out of search results. Add route metadata in `src/data/page-info.ts` and include each public route in prerendering and the sitemap.
- Keep secrets out of all `VITE_*` settings. Document new public variables in `.env.example`.

## Assets and data

- Give photos descriptive lowercase filenames with hyphens. Import them from `src/assets/images/` so Vite can validate and bundle them.
- Keep reference images in `docs/design/`. Reserve `public/` for files that need stable public URLs. Keep editor exports, caches, and build output out of source control.
- Use fictional appointment details for testing. Never commit secrets, real patient information, or browser storage exports. Keep the booking flow local unless an integration is explicitly requested.

## Verification

- Run `pnpm lint` and `pnpm test` (includes `pnpm build`) before handing off code changes. Report any checks that could not run.
- For UI changes, check affected routes at desktop and mobile widths. Preserve meaningful alt text, form labels, focus indicators, and keyboard dismissal for dialogs.
- For asset changes, check the production preview for missing images and confirm that design references stay out of `dist/`.
