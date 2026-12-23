# Budapest Places

A catalogue of photo studios and specialty coffee shops in Budapest that answers the questions people usually have to call about: the price with VAT, the minimum booking, whose beans they brew, whether you can bring a dog.

> **Status: in development, not launched yet.** The site name (`hol?`) is a placeholder, and some details are still being confirmed with the owners. Unknown facts are shown as "to be confirmed".

![Home page](docs/home.png)

## Features

- **Two catalogues**: 15 photo studios and 15 coffee shops, each with its own filters. The filters live in the address, so a filtered list can be shared as a link.
- **Comparable prices.** Studios that list prices without VAT get the 27% added, so every price reads the same way.
- **What is nearby.** A map with the nearest places, sorted by distance from your location, a station or any point you click.
- **A page for each place** with the data source, the date it was checked and whether we have been there.
- **Three languages**: Hungarian, English and Russian.
- **An admin page** for adding, changing and removing places without touching the code.
- **Works without a server.** The build is plain HTML, CSS and JavaScript that runs on any hosting.

![Photo studio catalogue](docs/studios.png)

## Tech

Next.js (static export), React, TypeScript, Leaflet with OpenStreetMap. ESLint, Prettier and Vitest for checks. No database and no CMS.

## Getting started

You need Node.js 22 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # lint, formatting, types and tests
npm run build   # static site in out/
```

The build stops if the place data has a mistake, such as an unknown district or coordinates outside Budapest.

Upload the contents of `out/` to the web root of your hosting.

| Variable             | What it does                                                           |
| -------------------- | ---------------------------------------------------------------------- |
| `SITE_URL`           | Public address, starts with `https://`. Required with `ALLOW_INDEXING` |
| `ALLOW_INDEXING=yes` | Lets search engines in. Off by default until launch                    |
| `BASE_PATH=/folder`  | Needed when the site is served from a subfolder                        |

```bash
SITE_URL=https://example.com ALLOW_INDEXING=yes npm run build
```

## Where things are

| Path                                           | Contents                                                   |
| ---------------------------------------------- | ---------------------------------------------------------- |
| `src/data/studios.json`, `src/data/cafes.json` | The places. Facts are stored once for all languages        |
| `src/data/types.ts`                            | Which fields a place has                                   |
| `src/data/validate.ts`                         | Checks of the place data                                   |
| `src/admin/`                                   | The admin page                                             |
| `src/lib/i18n/`                                | Interface texts, one file per language                     |
| `src/lib/places.ts`                            | Filters and ready-made rows for the catalogues and the map |
| `src/lib/site.ts`                              | Site name and contact email                                |
| `src/components/catalog/`                      | Catalogues and filters                                     |
| `src/components/map/`                          | The map and the list of nearest places                     |
| `src/app/globals.css`                          | Styles                                                     |

## Adding places

Open `/admin/` on the site or at `http://localhost:3000/admin/`. The page asks for a GitHub key and shows how to make one: a fine-grained token for this repository only, with "Contents: Read and write". The key stays in your browser.

Every save is a commit in `main` that changes `studios.json` or `cafes.json`. The site shows it after the next build and upload. The repository that the page writes to is set in `src/lib/site.ts`.

You can also edit the JSON files by hand. Use `null` for anything you do not know.

## Notes for developers

Pages prepare the rows on the server and pass them to the interactive parts, so browsers get only one language and only the fields they show. Do not import `src/data` or `dict` in files marked `'use client'`.

## Data and privacy

- Facts come from the studios' own websites and from coffee guides. Every page links to its source.
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- The visitor's location is used only in the browser to sort places. It is not stored or sent to us. Map tiles are loaded from OpenStreetMap servers.

## Before launch

- [ ] Final name and domain
- [ ] Contact email for owners
- [ ] Hungarian texts checked by a native speaker
- [ ] Data confirmed with studios and coffee shops
