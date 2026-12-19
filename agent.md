# MEDICARE+ contributor rules

## Development

- Use the Node version in `.nvmrc` and the pnpm version in `package.json`. Install with `pnpm install --frozen-lockfile`.
- Manage dependencies with pnpm and commit `pnpm-lock.yaml` alongside dependency changes. Keep a single lockfile.
- Keep changes focused. Preserve existing routes, content, and responsive behavior unless the task calls for a change.
- Use strict TypeScript, type-only imports, and function components. Put shared UI in `src/components/` and page views in `src/pages/`.
- Keep shared clinic content in `src/data/clinicData.ts` and navigation in `src/data/navigation.ts`. Reuse the theme tokens in `src/index.css`.

## Assets and data

- Give photos descriptive lowercase filenames with hyphens. Import them from `src/assets/images/` so Vite can validate and bundle them.
- Keep reference images in `docs/design/`. Reserve `public/` for files that need stable public URLs. Keep editor exports, caches, and build output out of source control.
- Use fictional appointment details for testing. Never commit secrets, real patient information, or browser storage exports. Keep the booking flow local unless an integration is explicitly requested.

## Verification

- Run `pnpm lint` and `pnpm build` before handing off code changes. Report any checks that could not run.
- For UI changes, check affected routes at desktop and mobile widths. Preserve meaningful alt text, form labels, focus indicators, and keyboard dismissal for dialogs.
- For asset changes, check the production preview for missing images and confirm that design references stay out of `dist/`.
