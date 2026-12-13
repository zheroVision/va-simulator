# VA Simulator

A browser-based virtual assistant training simulator. Practice inbox triage, calendar gatekeeping, travel crisis management, decision-making, and executive brief building with realistic client personas.

## Features

- **5 Client Personas** — Busy Exec, Chaos Founder, Demanding Investor, Hands-Off CEO, Micromanager
- **5 Scenario Types** — Inbox Triage (drag-and-drop), Calendar Gatekeeping, Travel Fire Drill, Decision Deck, Daily Brief Builder
- **Gamification** — XP, streaks, progressive unlock, letter grades (S/A/B/C/D)
- **Local persistence** — Progress saved in browser localStorage (no backend needed)
- **Responsive** — Works on desktop and mobile browsers

## Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
```

## Deploy

### GitHub Pages

This repo auto-deploys to GitHub Pages via GitHub Actions on every push to `main`.

Site URL: `https://zheroVision.github.io/va-simulator/`

Setup (one-time):
1. Push to `main` branch
2. Go to repo **Settings → Pages** → Source: **GitHub Actions**
3. Wait for the Actions workflow to complete

### Manual / Other Hosts

Build and deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages):

```bash
npm run build
# Deploy the dist/ folder
```

## Project Structure

```
va-simulator/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
├── src/
│   ├── main.js              # App entry: state, router, scoring
│   ├── style.css            # All styles (dark theme)
│   ├── data/
│   │   ├── personas.js      # 5 client personas
│   │   └── scenarios.js     # 5 scenario types (with generated spam emails)
│   └── components/
│       ├── ClientRoster.js
│       ├── ScenarioSelect.js
│       ├── InboxTriage.js
│       ├── CalendarGatekeep.js
│       ├── TravelFireDrill.js
│       ├── DecisionDeck.js
│       ├── DailyBriefBuilder.js
│       └── Scoreboard.js
└── .github/workflows/deploy.yml
```

## Tech Stack

- Vanilla JavaScript (ES modules)
- Vite (build tooling)
- No framework, no backend, no dependencies at runtime

## License

MIT
