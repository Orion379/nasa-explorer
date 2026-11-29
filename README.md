**Live site:** https://nasa-archives-explorer.vercel.app/
 
 # NASA Explorer

A React app for exploring NASA's public data — today's featured astronomy image, a searchable archive of NASA's photo library, and a personal favorites collection.

Built as the final project for a 2-month frontend bootcamp (intermediate track: advanced API integration).

**Live demo:** https://nasa-archives-explorer.vercel.app/

## Features

- **Today** — NASA's Astronomy Picture of the Day, with a date picker to browse the archive back to 1995. Gracefully handles NASA's API returning errors or broken data (see _Known issues_ below).
- **Explore** — search NASA's full image and video library, or browse by topic (Mars, Jupiter, Hubble, Earth, Moon). Search is debounced to avoid firing a request on every keystroke.
- **Favorites** — save any image to a personal collection, persisted in the browser via `localStorage`, shared across the app through React Context.
- Click any image to view it full-size with details in a modal.
- Loading skeletons, retry-on-failure, and an app-wide error boundary so a crash or a failed request never breaks the whole page.

## Tech stack

- React + Vite
- React Router
- NASA Open APIs: [APOD](https://api.nasa.gov/) and the [NASA Image and Video Library](https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf)

## Getting started

```bash
git clone [your repo link here]
cd [your project folder name]
npm install
```

Create a `.env` file in the project root:

```
VITE_NASA_KEY=your_api_key_here
```

Get a free key at [api.nasa.gov](https://api.nasa.gov/).

```bash
npm run dev
```

## Project structure

```
src/
  api/          # one file per external API — builds request URLs, normalizes responses
  components/   # reusable UI: ImageCard, ImageGrid, Modal, Navbar, ErrorBoundary, Skeleton
  context/      # FavoritesContext — shared favorites state
  hooks/        # useFetch, useDebounce, useLocalStorage
  pages/        # Home, Explore, Favorites — one per route
```

Each API integration follows the same pattern: a `build*Url()` function constructs the request, and a `normalize*()` function reshapes NASA's response into a consistent internal format, so components never depend on the exact field names NASA returns.

## Known issues

NASA is currently migrating the APOD service from `apod.nasa.gov` to `science.nasa.gov/apod`. During this migration, the APOD API has intermittently returned errors (504/500) or broken placeholder data (e.g. a generic NASA logo instead of the actual photo) for some dates. The app detects these cases and shows a clear fallback message with a link to view the entry directly on NASA's site, rather than displaying broken content. This is an upstream issue, not a bug in the app — the Explore and Favorites features, which use a separate NASA API, are unaffected.

The Mars Rover Photos endpoint was part of the original plan but returned no data during development, so the project uses the NASA Image and Video Library instead, searchable/filterable by topic including Mars imagery.

## Author

Birhane Telayneh Kefyalew — ISHub bootcamp final project.

Email: birhane.telayneh@gmail.com
LinkedIn: https://shorturl.at/qB7Ki
Github: https://github.com/Orion379
