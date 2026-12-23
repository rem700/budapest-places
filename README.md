# Budapest Places

A catalogue of photo studios and specialty coffee shops in Budapest that answers the questions people usually have to call about: the price with VAT, the minimum booking, whose beans they brew, whether you can bring a dog.

> **Status: in development, not launched yet.** The site name (`hol?`) is a placeholder, and some details are still being confirmed with the owners. Unknown facts are shown as "to be confirmed".

![Home page](docs/home.png)

## Features

- **Two catalogues**: 15 photo studios and 15 coffee shops, each with its own filters.
- **Comparable prices.** Studios that list prices without VAT get the 27% added, so every price reads the same way.
- **What is nearby.** A map with the nearest places, sorted by distance from your location, a station or any point you click.
- **A page for each place** with the data source, the date it was checked and whether we have been there.
- **Three languages**: Hungarian, English and Russian.
- **Works without a server.** The build is plain HTML, CSS and JavaScript that runs on any hosting.

![Photo studio catalogue](docs/studios.png)

## Tech

Next.js (static export), React, TypeScript, Leaflet with OpenStreetMap. No database and no CMS.

## Getting started

You need Node.js 22 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # type check
npm run build   # static site in out/
```

Upload the contents of `out/` to the web root of your hosting.

| Variable             | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `SITE_URL`           | Public address, used in canonical and language links |
| `ALLOW_INDEXING=yes` | Lets search engines in. Off by default until launch  |
| `BASE_PATH=/folder`  | Needed when the site is served from a subfolder      |

```bash
SITE_URL=https://example.com ALLOW_INDEXING=yes npm run build
```

## Where things are

| Path                                       | Contents                                            |
| ------------------------------------------ | --------------------------------------------------- |
| `src/data/studios.ts`, `src/data/cafes.ts` | The places. Facts are stored once for all languages |
| `src/data/types.ts`                        | Which fields a place has                            |
| `src/lib/i18n.ts`                          | Interface texts in all languages                    |
| `src/lib/site.ts`                          | Site name and contact email                         |
| `src/components/`                          | Catalogues, filters and the map                     |
| `src/app/globals.css`                      | Styles                                              |

To add a place, copy an entry in `studios.ts` or `cafes.ts` and change it. Use `null` for anything you do not know.

## Data and privacy

- Facts come from the studios' own websites and from coffee guides. Every page links to its source.
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- The visitor's location is used only in the browser to sort places. It is not stored or sent to us. Map tiles are loaded from OpenStreetMap servers.

## Before launch

- [ ] Final name and domain
- [ ] Contact email for owners
- [ ] Hungarian texts checked by a native speaker
- [ ] Data confirmed with studios and coffee shops
