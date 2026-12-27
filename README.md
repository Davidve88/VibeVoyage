# VibeVoyage

Places with a great vibe, handpicked by you, for your people.

A static, trilingual (EN / DE / ES) guide to Barcelona and Catania. No backend and no accounts: everything a visitor saves stays on their device.

Live site: https://davidve88.github.io/VibeVoyage/

## Features
- Place cards with photos (Wikimedia Commons, credited), cost label, approximate time, "More details" and a **Nearby** list (computed from coordinates, with optional hand-picked overrides).
- Theme filter, shared by the **Places** and **Map** views (Leaflet + OpenStreetMap, loaded only when the map is opened).
- **My list**: add places from a card or a map pin, tick them as visited, share the list as a link or as text.
- Text-size control, dark mode, cookieless analytics (Cloudflare Web Analytics).
- One page per city: `/en/barcelona/`, `/en/catania/`. `/en/` is the city chooser. Each city has its own list, welcome and dedications.
- `/en/barcelona/?for=noemi` and `/en/catania/?for=schatzi` show a personal welcome card. Links from before Catania (`/en/?for=noemi`, `/en/#shared=...`) still open Barcelona.

## Develop
```bash
npm install
npm run dev      # http://localhost:4321/VibeVoyage/
npm run build    # static output in dist/
```
Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Add a city
1. Add an entry to `src/data/cities.ts` (name, map centre, tagline, welcome, dedications). The key is the URL part.
2. Add places in `src/content/places/<city>/` and photos in `src/assets/places/<city>/`.
3. If needed, add areas or themes to `src/data/taxonomy.ts`. A city only shows the themes its places use.

## Personal dedication
In `src/data/cities.ts`, add a key with a heading (`h`) and text (`b`) in the three languages under that city's `dedications`. The link is then `/en/<city>/?for=<key>`. The repository and site are public, so anyone can read these texts.

## Add or edit a place
One JSON file per place in `src/content/places/<city>/`; the schema is in `src/content.config.ts` and the build fails on missing fields.

- `text`, `tip`, `how`, `good` (More details bullets) are written in `en`, `de` and `es`.
- `themes`, `area`, `cost` use ids from `src/data/taxonomy.ts` (`area` is kept in the data but not shown as a filter).
- `coords` drives the map and the Nearby list. Optional: `steep: true` for hilltop places (longer, "uphill" walking times) and `near: ["id", ...]` to override the computed Nearby list.
- `query` overrides the Google Maps search text. `notNearby: true` keeps events and general areas out of other cards' Nearby lists.
- `photo` points to a file in `src/assets/places/<city>/` plus author, licence and the Commons page URL (shown as the credit). `npm run photos` downloads listed photos that are missing; it also runs before each build. Commit the files so later builds do not depend on Commons.
- Opening hours and prices are deliberately not stored; link to the official page instead.

## Add or edit a dish
One JSON file per typical dish in `src/content/dishes/<city>/`, shown in the **Food** view (`#food`) in `order`, split by `kind` (`savoury` or `sweet`). `diet` uses ids from `src/data/taxonomy.ts`. Dishes only, no restaurants. A city without dishes shows no Food view. Photos work as for places, in `src/assets/dishes/<city>/`.

## Storage keys (browser localStorage)
`vv-list` (saved + visited), `vv-fs` (text size), `vv-welcome` (welcome card dismissed). Barcelona uses these original keys; other cities add their id, as in `vv-list-catania` and `vv-welcome-catania`.

## Analytics
Set the Cloudflare token (or an Umami website id) in `src/data/analytics.ts`. Leave `id` empty to ship no tracking script.

## Remove after the holidays
`src/content/places/catania/capodanno.json` is the New Year's Eve 2026 concert: delete the file once it is over.

## Legacy
`legacy/` holds the original single-file prototype for reference.
