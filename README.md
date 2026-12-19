# -clinic-website

A React and TypeScript clinic site with a service directory, specialist profiles, a photo gallery, and a demo appointment form. Medicare+ is the temporary display name.

## Run locally

Use Node.js 26.12.0 from `.nvmrc` and pnpm 12.11.2. With nvm, run `nvm install` from the project root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The demo needs no API keys or environment file.

## Site identity and search previews

Copy `.env.example` to `.env.local` to change public settings. Set `VITE_SITE_NAME`, `VITE_SITE_URL` (origin only) and `VITE_CONTACT_EMAIL`. Add the X handle, full HTTPS social profile URLs and public verification codes when available. Restart the dev server after changes and rebuild before publishing. All `VITE_*` values are public.

Development pages and builds using `https://example.com` or localhost request `noindex, nofollow`. A production build with a real origin enables indexing. Replace the placeholder name and review the demo content before that build. The demo uses `@example` for X card attribution and excludes it from profile links and structured data.

Vite renders `/`, `/about/`, `/services/`, and `/gallery/` into separate HTML files. Serve `dist/` at the site root with directory index support. Legacy hash links redirect to the matching page. Each page includes a canonical URL, description, JSON-LD, Open Graph metadata for LinkedIn and other networks, and an X large-image card. The build generates 1200 × 630 JPEGs under `dist/social/`, icons, a web manifest, `robots.txt` and `sitemap.xml`.

## Checks

- `pnpm lint` runs strict TypeScript checks.
- `pnpm build` creates the production site in `dist/`.
- `pnpm test` builds and checks page metadata, social images, fonts, layout, and gallery hydration with reduced motion.
- `pnpm preview` serves the latest production build locally.
- `pnpm clean` removes the production build.

## Project layout

- `src/data/` holds clinic content, navigation, site settings and per-page preview copy.
- `src/app.tsx`, `src/components/` and `src/pages/` contain page views, shared UI and dialogs.
- `src/entry-server.tsx` and `src/site-head.tsx` render the initial markup. `scripts/` builds the static pages and preview assets.
- `src/index.css` loads Tailwind, the local variable fonts and the initial hero animation. `src/motion/` coordinates GSAP scroll effects, Lenis and Framer Motion transitions.
- `src/assets/images/` contains imported photos. The [design references](docs/design/home-full-page.png) in `docs/design/` stay out of the production build.

## Demo appointments

Use fictional details. Requests stay in the current browser under the local storage key `medicare_plus_appointments`. The app has no scheduling backend or email delivery.
