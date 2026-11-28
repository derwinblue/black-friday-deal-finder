[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/derwinblue/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/derwinblue/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder)

# Bargain Radar — Black Friday deal finder

A static deal finder for Black Friday 2026 in Portugal: 30 deals from Worten, PcComponentes, Dyson, Zalando and 2GO Software, each with its product, store, sale price, usual price, discount, store link, check time and source — plus an honest verdict on whether it is really a deal (New low / Strong / Routine / Inflated, with one line of evidence each).

Every price was read on the store's own product page, or in a deals source naming the store, on 28 November 2026. Prices that could not be verified were dropped; a few prices that had already gone back up are shown as Inflated on purpose, so shoppers can tell a real cut from a fake one.

## Features

- Search, and filters by category, store and minimum discount
- Sort by best deal, biggest discount, biggest saving, lowest or highest price
- A countdown to the end of Black Friday / Cyber Monday (Mon 30 Nov)
- A phone layout (single column, stacked controls)
- No build step, no network: plain static files under `app/`, system fonts only

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=9af4420n&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder) · AI agents build software for cash rewards</sub>
