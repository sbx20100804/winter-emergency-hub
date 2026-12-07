# Winter Emergency Hub

A single-page web app for **Hackstead: Winterfest 2026** (theme: **Winter Emergency Services**).
It helps households prepare for blizzards and extreme cold: live winter weather alerts,
a blizzard preparation checklist, a personalized 72-hour emergency kit builder, cold-weather
first-aid guidance, and emergency contacts.

- **Live demo:** https://sbx20100804.github.io/winter-emergency-hub/
- **Stack:** pure HTML + CSS + JavaScript. No build step, no frameworks, no API keys, no paid services.
- **Languages:** English and Chinese (in-app language switcher).

## Screenshots

![Hero — live weather and storm readiness at a glance](screenshots/01-hero.png)
![Live weather — current conditions, 24h trend, hazard alerts](screenshots/02-weather.png)
![Storm prep checklist — 29 items, progress saved locally](screenshots/03-checklist.png)
![72-hour emergency kit builder — sized to your household](screenshots/04-supplies.png)
![Cold-weather first aid — hypothermia and frostbite guides](screenshots/05-first-aid.png)
![Emergency contacts — auto-localized to your region](screenshots/06-contacts.png)

## Features

1. **Live weather & severe weather alerts** — powered by the free [Open-Meteo](https://open-meteo.com/)
   forecast API (no key required). Search any city in the world (Open-Meteo geocoding API) or use
   your device location. Shows current temperature, feels-like / wind chill, wind & gusts,
   precipitation, snowfall, and the next 24 hours, with automatic alerts for extreme cold,
   blizzard risk, freezing rain / ice storms, and damaging winds. °F / °C toggle (preference saved).
2. **Blizzard preparation checklist** — interactive checkboxes with a progress bar; state persists
   in `localStorage` on the device.
3. **Emergency kit builder** — enter household size and whether it includes an older adult,
   a child, and/or a pet, and get a personalized 72-hour supply list (water, food, warmth,
   first aid, tools, special-needs sections). Copy to clipboard or print.
4. **Cold-weather first aid** — quick-reference cards for hypothermia and frostbite:
   warning signs, what to do, what NOT to do, and when to call 911.
5. **Emergency contacts** — automatically localized to the visitor's region (10 regions:
   US, China, Canada, UK, EU, Japan, Korea, Hong Kong, Taiwan, Australia — detected from
   timezone, with a manual override). US numbers include 911, 211 (warming centers & local
   help), Poison Control, FEMA, Red Cross, and 311, plus how to find a warming center.
6. **Bilingual UI** — switch between English and Chinese; preference saved.

## Design

Built on a small token-based design system (`design-system/`): W3C Design Tokens
(`tokens.json`), CSS custom properties (`tokens.css`), and a master spec (`MASTER.md`).
Bold neubrutalist style — Lexend headings, Public Sans body, alert red + safety blue.

## Run it

```bash
cd winter-emergency-hub
python3 -m http.server 8000
# open http://localhost:8000/
```

Or simply double-click `index.html` (all features work from `file://` except geolocation,
which needs a secure context).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and all content |
| `styles.css` | Styling (responsive, design tokens) |
| `app.js` | Weather fetching, alerts, checklist, kit builder |
| `i18n.js` | English / Chinese translations |
| `design-system/` | Design tokens, CSS variables, master spec |
| `README.md` | This file |
| `LICENSE` | MIT License |

## Data sources & notes

- Weather: Open-Meteo forecast + geocoding APIs (free, no key, CC BY 4.0).
- First-aid guidance is summarized from public CDC / American Red Cross cold-weather
  guidance and is a quick reference, not medical advice.
- No personal data, keys, or secrets are stored in this project. The checklist, unit,
  and language preferences are saved only in the visitor's own browser (`localStorage`).
- Built with AI assistance (AntiGravity) and reviewed by the author.

## License

MIT — see `LICENSE`.
