# PlayCore

PlayCore is a full-stack React application for discovering free-to-play games. It combines server-rendered game pages, a filterable catalog, and a personal favorites list stored locally in the browser.

Built as a portfolio project to showcase React Router 8 Framework Mode with SSR, TypeScript, Tailwind CSS 4, and Feature-Sliced Design.

## Demo

Live demo: [https://play-core-eight.vercel.app/](https://play-core-eight.vercel.app/)

## Screenshots

Catalog and game detail screenshots are included. The favorites and demo GIF placeholders can be replaced when ready.

| Catalog                                    | Game details                                         |
|--------------------------------------------|------------------------------------------------------|
| ![Catalog](public/screenshots/catalog.png) | ![Game details](public/screenshots/game-details.png) |

## Features

- SSR catalog with server-side initial data loading.
- Sorting by popularity, release date, name, and relevance.
- Filtering by platform and genre.
- Search by game title with debounced URL updates.
- Shareable catalog state: filters, search, and page are stored in query params.
- Pagination with responsive controls.
- Dedicated game page with description, screenshots, facts, and system requirements.
- Favorites with add/remove controls, counter in the header, and a dedicated `/favorites` page.
- Favorites persisted in `localStorage` with hydration-safe rendering.
- SEO metadata: title, description, canonical, Open Graph, Twitter cards, and theme color.
- Accessible focus states, semantic external links, and a dedicated 404 page.
- Responsive dark UI built with Tailwind CSS 4.

## SEO

SEO was implemented at the route level with React Router `meta` functions and server-side rendering.

- **SSR content**: the catalog receives its initial games from a route loader, and game detail pages are server-rendered from the FreeToGame API. Crawlers receive real HTML instead of a client-side loading state.
- **Unique page metadata**: every route has its own `title` and `description`. Home, game details, favorites, and the 404 page do not share generic template text.
- **Game detail SEO**: the title uses the game name, the description uses the game short description, and the game thumbnail is reused as `og:image` when available.
- **Canonical URLs**: each page outputs a `canonical` link and `og:url` built from `VITE_SITE_URL`, pointing to the deployed domain instead of a placeholder.
- **Open Graph**: `og:title`, `og:description`, `og:type`, `og:site_name`, `og:url`, and `og:image` are generated for every route.
- **Twitter Cards**: `twitter:card` is set to `summary_large_image`, with matching title, description, and image tags.
- **Social preview image**: `public/og-image.png` is a 1200x630 placeholder used in social and messenger previews. It can be replaced with a branded image later.
- **Technical tags**: UTF-8 charset, viewport, `theme-color`, favicon, and `lang="en"` are set globally in the root layout.
- **Error pages**: unknown URLs use a dedicated 404 route with its own metadata instead of a raw technical error page.
- **Semantics and accessibility**: external links use real `<a>` elements, focus states are visible, and pagination controls expose `aria-label` / `aria-current` to assistive technologies.

## Tech stack

- React 19
- React Router 8 Framework Mode (SSR, loaders, meta, error boundaries)
- TypeScript (strict mode)
- Tailwind CSS 4
- Vite 8
- Zustand (including `persist` for favorites)
- Feature-Sliced Design

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with HMR. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build locally. |
| `npm run typecheck` | Generate React Router types and run TypeScript checks. |

For deployment, run `npm run build` and serve the output of the `build/` directory with a Node.js hosting provider that supports React Router 8 server builds.

## Project structure

The application lives in `src/` and follows Feature-Sliced Design:

```txt
src/
  app/        # root layout, routes, global styles
  pages/      # route-level pages
  widgets/    # composed UI blocks (header, footer, game catalog)
  features/   # user-facing features (favorite button)
  entities/   # domain models, API calls, and reusable entity UI
  shared/     # API client, config, hooks, storage, and generic UI
```

Route modules stay in `src/app/routes/` because React Router generates types only for that directory. Reusable page components live in `src/pages/`.

## Data source

Game data comes from the [FreeToGame API](https://www.freetogame.com/api-doc). No API key is required.

Because the project uses a free public API, data availability, response times, and image quality depend on that service. If the API is unavailable, the catalog shows an error state with a retry action.

## Configuration

The site URL used in canonical and Open Graph tags can be set with `VITE_SITE_URL`:

```bash
VITE_SITE_URL=https://play-core-eight.vercel.app npm run build
```

If it is not set, the deployed demo URL is used by default.

Replace `public/og-image.png` with your own social sharing image (recommended size: 1200x630) for a stronger portfolio presentation.

## Possible improvements

- Add automated tests and CI checks.
- Add client-side caching and request deduplication.
- Add a custom domain and record a demo GIF.

## License

[MIT](LICENSE)
