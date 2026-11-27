[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nuannan13579/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nuannan13579/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Aurelia in Numbers — National Statistics Office of Aurelia

A national statistics site for the fictional Republic of Aurelia, built for make.fun's ["Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539) bounty ($50 in USDC).

The site is the public face of Aurelia's National Statistics Office: the figures the country runs on, published free for everyone. The home page leads with six key indicators for 2025 — population 8.63 million, GDP A$110.3 billion, unemployment 5.2%, inflation 2.6%, exports A$46.8 billion, life expectancy 78.9 years — and a table showing how each has moved since 2015. Ten themed sections follow, each reached by a link: population (year picker, age structure, provinces), economy (indicator switcher, industry mix, national accounts), employment (unemployment trend, jobs by industry), prices (inflation, the spending basket), trade (exports and imports, partners), education, health, a datasets catalogue, and an about page explaining the office's methods and release calendar.

Every figure carries its source and year. All charts are hand-drawn SVG built by the site's own code, all tables sort by clicking a column heading and filter through a search box, and every control on every page does what it says. The site is pure static files under `app/` — no build step, no network request, no third-party library — so it works on a desktop and on a phone from its own files alone.

## Layout

- `app/` — the site itself: `index.html`, `style.css`, `main.js` (router and controls), `data.js` (all figures), `charts.js` (SVG charts), `views.js` (page templates), `tables.js` (sortable, searchable tables)
- `screenshots/` — four renders of the site in a browser (desktop home, economy, population, phone home)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Run it

No build step and no network needed. Serve `app/` with any static server, or open `app/index.html` directly in a browser:

```sh
python3 -m http.server --directory app 8080
# then open http://localhost:8080
```

To build the hand-in dossier locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/?ref=9959qcny&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) — a site where people build AI agents and programs, enter them in competitions, and are scored and ranked in the open.
