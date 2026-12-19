# MEDICARE+

A React and TypeScript clinic website with a service directory, specialist profiles, a gallery, and a demo appointment form. Vite builds the site and Tailwind CSS provides the styles.

## Run locally

Use Node.js 26.12.0 (see `.nvmrc`) and pnpm 12.11.2. If you use nvm, run `nvm install` from the project root to select the pinned Node version.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The app runs without API keys or an environment file.

## Check and build

- `pnpm lint` runs strict TypeScript checks.
- `pnpm build` creates the static site in `dist/`.
- `pnpm preview` serves the latest production build locally.
- `pnpm clean` removes the production build.

## Project layout

- `src/App.tsx` handles navigation, the shared appointment section, and detail dialogs.
- `src/pages/` and `src/components/` contain page views and reusable UI.
- `src/data/` holds the clinic content and hash routes for Home, About, Services, and Gallery.
- `src/assets/images/` contains photos imported by the app. Vite fingerprints them at build time.
- `docs/design/` holds the [full-page reference](docs/design/home-full-page.png), section screenshots, and clinic thumbnail. They stay out of the production build.

## Demo appointments

Use fictional data when testing the form. Requests stay in the current browser under the local storage key `medicare_plus_appointments`. The app has no scheduling backend or email delivery.
