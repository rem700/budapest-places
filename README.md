# Budaspots

A catalogue of photo studios, specialty coffee shops and things to do in Budapest that answers the questions people usually have to call about: the price with VAT, the minimum booking, whose beans they brew, whether you can bring a dog.

> **Status: in development, not launched yet.** Some details are still being confirmed with the owners. Unknown facts are shown as "to be confirmed".

![Home page](docs/home.png)

## Features

- **Three catalogues**: 27 photo studios, 106 coffee shops and 15 places for fun (arcades, rage rooms, archery, axe and knife throwing, darts), each with its own filters. The filters live in the address, so a filtered list can be shared as a link.
- **Comparable prices.** Studios that list prices without VAT get the 27% added, so every price reads the same way.
- **What is nearby.** A map with the nearest places, sorted by distance from your location, a station or any point you click.
- **A page for each place** with the data source, the date it was checked and whether we have been there.
- **Four languages**: Hungarian, English, German and Russian.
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

| Variable             | What it does                                                                        |
| -------------------- | ----------------------------------------------------------------------------------- |
| `SITE_URL`           | Public address, starts with `https://`. Required with `ALLOW_INDEXING`              |
| `ALLOW_INDEXING=yes` | Lets search engines in. On in the deployment, off elsewhere                         |
| `GA_ID=G-XXXX`       | Another Google Analytics 4 number for a test. The usual one is in `src/lib/site.ts` |
| `BASE_PATH=/folder`  | Needed when the site is served from a subfolder                                     |

```bash
SITE_URL=https://budaspots.com ALLOW_INDEXING=yes npm run build
```

## Publishing

GitHub checks every change in `main`, builds the site and uploads it over FTPS. The upload is off until these are set in **Settings → Secrets and variables → Actions**:

| Name           | Kind     | Value                                                    |
| -------------- | -------- | -------------------------------------------------------- |
| `FTP_SERVER`   | Secret   | FTP server name from the hosting panel, without `ftp://` |
| `FTP_USERNAME` | Secret   | An FTP account that opens only the folder of this site   |
| `FTP_PASSWORD` | Secret   | Its password                                             |
| `SITE_URL`     | Variable | Address of the site. Turns the upload on, so add it last |

Only changed files are uploaded, and only files that came from here are ever deleted. The last step opens the site and checks that it shows the new version.

To publish by hand, run the build and upload the contents of `out/` to the root folder of the site, including the hidden `.htaccess`.

## Where things are

| Path                      | Contents                                                         |
| ------------------------- | ---------------------------------------------------------------- |
| `src/data/*.json`         | The places. Facts are stored once for all languages              |
| `src/data/types.ts`       | Which fields a place has                                         |
| `src/data/validate.ts`    | Checks of the place data                                         |
| `src/admin/`              | The admin page                                                   |
| `src/lib/i18n/`           | Interface texts, one file per language                           |
| `src/lib/places.ts`       | Filters and ready-made rows for the catalogues and the map       |
| `src/lib/sections.ts`     | The list of catalogues                                           |
| `src/lib/topics.ts`       | Pages for one kind of place or one district, built from the data |
| `src/lib/analytics.ts`    | Google Analytics, loaded only after consent                      |
| `src/lib/site.ts`         | Site name and contact email                                      |
| `src/components/catalog/` | Catalogues and filters                                           |
| `src/components/map/`     | The map and the list of nearest places                           |
| `src/app/globals.css`     | Styles                                                           |

## Adding places

Open `/admin/` on the site or at `http://localhost:3000/admin/`. The page asks for a GitHub key and shows how to make one: a fine-grained token for this repository only, with "Contents: Read and write". The key stays in your browser.

Every save is a commit in `main` that changes one of the files in `src/data`. The site shows it after the next upload, which is automatic once [publishing](#publishing) is set up. The repository that the page writes to is set in `src/lib/site.ts`.

You can also edit the JSON files by hand. Use `null` for anything you do not know.

## Photos

Pictures in `public/photos` show the city and the craft, never the listed places. They are free stock photos (Pixabay, and one CC0 photo from Unsplash) that need no credit. When you replace one, use a picture with the same freedom and update its size and description.

## Notes for developers

Pages prepare the rows on the server and pass them to the interactive parts, so browsers get only one language and only the fields they show. Do not import `src/data` or `dict` in files marked `'use client'`.

## Data and privacy

- Facts come from the places' own websites and from guides. Every page links to its source.
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- The visitor's location is used only in the browser to sort places. It is not stored or sent to us. Map tiles are loaded from OpenStreetMap servers.

## Before launch

- [x] Final name and domain: Budaspots, budaspots.com
- [ ] Contact email for owners
- [ ] Hungarian texts checked by a native speaker
- [ ] Data confirmed with studios and coffee shops
