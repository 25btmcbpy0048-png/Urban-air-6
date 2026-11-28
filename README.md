<div align="center">

<svg width="56" height="56" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vayura logo">
  <rect width="32" height="32" rx="8" fill="#070A10" stroke="#1E293B"/>
  <path d="M7 12.5c3.5-3.5 7.5-3.5 11 0s7.5 3.5 7-1" stroke="#7CF5C8" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M7 19c3.5-3.5 7.5-3.5 11 0s7.5 3.5 7-1" stroke="#7CF5C8" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
  <circle cx="24" cy="9" r="2" fill="#7CF5C8"/>
</svg>

# Vayura — Urban Air Intelligence

**Breathe smarter through smog season.**

![React 19](https://img.shields.io/badge/React-19-070A10?labelColor=121926&color=7CF5C8)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-070A10?labelColor=121926&color=7CF5C8)
![Vite](https://img.shields.io/badge/Vite-6-070A10?labelColor=121926&color=7CF5C8)
![Tailwind 4](https://img.shields.io/badge/Tailwind-v4-070A10?labelColor=121926&color=7CF5C8)
![Gemini](https://img.shields.io/badge/Gemini-3.1_Flash_Lite-070A10?labelColor=121926&color=7CF5C8)
![Tests](https://img.shields.io/badge/Tests-93%2F93_passing-070A10?labelColor=121926&color=22C55E)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2_AA-070A10?labelColor=121926&color=7CF5C8)
![License](https://img.shields.io/badge/License-Public-070A10?labelColor=121926&color=9AA5B8)

</div>

---

## Screenshots

> **TODO:** Start `npm run dev` + `npm run server:dev` and capture viewport screenshots into `docs/screenshots/` at `1440×900` (desktop) and `360×800` (mobile).

| View                            | Desktop / Mobile Asset         |
| ------------------------------- | ------------------------------ |
| Pulse (Home Observatory)        | `docs/screenshots/pulse.png`   |
| Rhythm (AI Daily Schedule)      | `docs/screenshots/rhythm.png`  |
| Route (Dijkstra Corridor Graph) | `docs/screenshots/route.png`   |
| Indoor (CADR & Window Strip)    | `docs/screenshots/indoor.png`  |
| Commons (Pledges & Ticker)      | `docs/screenshots/commons.png` |
| Mobile Dock (`360px`)           | `docs/screenshots/mobile.png`  |

---

## Why Vayura

- **Generic AQI numbers miss microclimate traps:** Morning thermal inversions trap fine particulates (`PM2.5`) at street level even when regional averages look moderate.
- **LLMs hallucinate environmental math:** Vayura keeps EPA breakpoints, CADR decay equations, and Dijkstra exposure weights in deterministic pure TypeScript, using Gemini strictly for personalized guidance.
- **Indoor air is ignored:** Families lack clear room-by-room purifier sizing (`4 ACH`) and low-cost DIY filtration alternatives during severe spikes.
- **Public health tools are rarely accessible:** Vayura ships WCAG 2.2 AA contrast in dark and light themes, `.sr-only` data twins for every SVG, and RTL Arabic support.

### Who It Is For

- **Vulnerable Households:** Parents of infants, asthmatics, and elderly residents needing safe outdoor windows and indoor filtration targets.
- **Daily Commuters:** Cyclists, walkers, and transit riders comparing inhaled `PM2.5` dose across routes and modes.
- **Neighborhood Leads:** Community organizers coordinating emission-abatement pledges and multilingual emergency broadcasts.

---

## Feature Tour

| Module      | What it does                                                                                                               | Key tech                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Pulse**   | Animated EPA radial gauge (`0–500`), spatial sector heat grid, 5-pollutant sparklines with deltas, and smog/wind simulator | `useAirAnalytics`, SVG radial gauge, `buildPollutantBreakdown`       |
| **Rhythm**  | Illustrated persona picker, hourly schedule timeline with "now" marker, expandable rationale, and sticky summary           | `PersonaPicker`, `DayTimeline`, Gemini 3.1 Flash Lite + fallback     |
| **Route**   | Corridor waypoint selector, Dijkstra lowest-exposure SVG graph, and ranked horizontal dose comparison                      | `dijkstraLowestExposure`, `calculateCommuteMetrics`, `ModeCompare`   |
| **Indoor**  | Room CADR calculator (`4 ACH`), 60-min `PM2.5` decay curve SVG, 24-hour window strip, and numbered DIY lab                 | `calculateRequiredCADR`, `estimatePurificationTime`, `WindowPlanner` |
| **Commons** | Live `CO₂` and `PM2.5` offset strip, alert-ticker emergency broadcasts, and interactive household pledges                  | `calculateCommunityOffset`, `BroadcastPanel`, `PledgeTile`           |

---

## How It Works

```mermaid
flowchart LR
  UI["React 19 Observatory UI (Pulse, Rhythm, Route, Indoor, Commons)"] --> Hooks["Domain Hooks & Context (AppContext, ThemeContext)"]
  Hooks --> Compute["Pure Compute Engine (src/lib/compute/)"]
  Hooks --> Storage["localStorage (vayura_*_v1 + migration)"]
  Hooks --> API["apiService (Typed HTTP Client)"]
  API --> Server["Express 5 Gateway (server.ts)"]
  Server --> Guard["Helmet + CORS + Rate Limit + Type Guards"]
  Guard --> Cache["SHA-256 LRU Cache (100 entries)"]
  Cache --> Gemini["Gemini 3.1 Flash Lite / Heuristic Fallback"]
```

1. **Local State & Migration:** `storageService` migrates any legacy keys into `vayura_*_v1` and hydrates zones, rooms, personas, and pledges.
2. **Deterministic Math:** `src/lib/compute/` computes EPA sub-indices, inversion lapse rates, Dijkstra exposure paths, and CADR decay curves with zero side effects.
3. **Observatory Rendering:** Components consume CSS design tokens (`dark` / `light` via `vayura_theme_v1`) and pair every SVG with an `.sr-only` text twin.
4. **Zero-Trust AI Proxy:** `apiService` posts validated zone and persona payloads to Express 5 (`/api/routine-insights`, `/api/emergency-advisory`).
5. **Cached Synthesis & Fallback:** `server.ts` checks the 100-entry SHA-256 LRU cache and calls Gemini 3.1 Flash Lite, falling back to deterministic heuristics if offline.

---

## Quick Start

```bash
npm install
npm run server:dev   # Terminal 1: Express 5 API gateway on :3001
npm run dev          # Terminal 2: Vite frontend dev server on :5173
```

### Environment Variables

| Name                | Required | Description                                                               |
| ------------------- | -------- | ------------------------------------------------------------------------- |
| `GEMINI_API_KEY`    | No       | Server-side Google Gemini API key; deterministic fallback runs if omitted |
| `PORT`              | No       | Express backend port (defaults to `3001`)                                 |
| `NODE_ENV`          | No       | Runtime environment (`development`, `test`, `production`)                 |
| `VITE_API_BASE_URL` | No       | Optional frontend API base URL override for split deployments             |

---

## Scripts

| npm script             | What it does                                                                   |
| ---------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`          | Starts Vite development server on port `5173`                                  |
| `npm run server:dev`   | Starts Express 5 backend with `tsx watch` on port `3001`                       |
| `npm run lint`         | Runs `oxlint --deny-warnings` across client, server, and test files            |
| `npm run typecheck`    | Runs strict `tsc --noEmit` on `tsconfig.json` and `tsconfig.test.json`         |
| `npm run format:check` | Verifies Prettier formatting against `.prettierrc`                             |
| `npm run test:run`     | Executes all 10 Vitest suites (93 tests)                                       |
| `npm run build`        | Compiles TypeScript and builds production Vite bundle into `dist/`             |
| `npm run validate`     | Runs `lint`, `typecheck`, `format:check`, `test:run`, and `build` sequentially |

---

## Design System ("Atmospheric Observatory")

- **Themes:** Dark default (`#070A10` ink, `#0C111B` / `#121926` surfaces, `rgba(255,255,255,0.08)` hairlines) and Paper Light (`#F6F4EF` paper, `#FFFFFF` surface, `#0B1220` ink), persisted in `vayura_theme_v1`.
- **Color Discipline:** One brand accent (`--obs-breath`: `#7CF5C8` dark / `#0E8F6A` light) plus standardized EPA AQI band colors (`--aqi-good` through `--aqi-hazardous`).
- **Typography:** Display `Bricolage Grotesque`, body `Inter Tight`, tabular numerals `JetBrains Mono` (`clamp(4rem, 12vw, 9rem)` hero AQI), and `Noto Sans Arabic` for RTL.
- **Motion & Contrast:** Gauge sweeps, shimmer skeletons, and tab fade-ins are CSS/SVG-only and disabled under `@media (prefers-reduced-motion: reduce)`; `@media (forced-colors: active)` preserves borders and text.

---

## Engineering Quality

| Pillar            | Evidence File                                | Verified Status                                                                       |
| ----------------- | -------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Code Quality**  | [CODE_QUALITY.md](CODE_QUALITY.md)           | `oxlint --deny-warnings` (0 errors/warnings), strict `tsc`, Prettier                  |
| **Security**      | [SECURITY.md](SECURITY.md)                   | Helmet CSP, CORS allowlist, 15 KB JSON cap, rate limit, `AppError`, `firestore.rules` |
| **Efficiency**    | [EFFICIENCY.md](EFFICIENCY.md)               | Zero chart/icon dependencies, pure SVG visuals, SHA-256 LRU cache                     |
| **Testing**       | [TESTING.md](TESTING.md)                     | 10 Vitest suites, 93/93 tests passing (`npm run test:run`)                            |
| **Accessibility** | [ACCESSIBILITY.md](ACCESSIBILITY.md)         | WCAG 2.2 AA landmarks, 44px touch targets, `.sr-only` twins, RTL Arabic               |
| **Problem Fit**   | [PROBLEM_ALIGNMENT.md](PROBLEM_ALIGNMENT.md) | EPA breakpoints, ASHRAE 4-ACH CADR, Dijkstra exposure routing                         |

---

## Project Structure

```text
src/
├── components/
│   ├── Shell/           # TopBar, SideRail, MobileDock, navItems
│   ├── Pulse/           # PulseView, AqiHero, CityHeatGrid, PollutantTrends
│   ├── Rhythm/          # RhythmView, PersonaPicker, DayTimeline, DaySummary
│   ├── Route/           # RouteView, ModeCompare
│   ├── Indoor/          # IndoorView, RoomPurifier, WindowPlanner, DiyLab
│   ├── Commons/         # CommonsView, ImpactStrip, BroadcastPanel, PledgeTile
│   └── ui/              # Button, Chip, Card, Stat, SegmentedControl, Disclosure, Skeleton, EmptyState, Toast, Alert, ZoneTile, Sparkline, icons
├── context/             # AppContext, appContextObject, useAppContext, appContextReducers, ThemeContext, themeContextObject, useTheme, types
├── hooks/               # useAirAnalytics, useExposureRouting
├── lib/
│   ├── compute/         # Pure EPA, CADR, Dijkstra, meteorology, commute dose, pollutant breakdown engines
│   └── constants/       # Urban zones, personas, IAQ hacks, pledges, translations, thresholds
├── services/            # apiService (ApiClientError), storageService (vayura_*_v1 + migration)
├── test/                # 10 Vitest test suites (93 tests)
└── types/               # telemetry, routine, community, api contracts
server/                  # aiService, cache, errors (AppError), logger, middleware, validators
server.ts                # Express 5 backend gateway
```

---

## Assumptions & Limitations

- **Sensor Simulation:** Urban sector readings are seeded deterministic fixtures with interactive smog-spike and dispersion controls until connected to live municipal telemetry feeds.
- **Theoretical IAQ Modeling:** Room CADR and decay curves assume well-mixed single-compartment air and default infiltration baselines.
- **AI Fallback:** When `GEMINI_API_KEY` is unset or unreachable, deterministic heuristic routines and localized emergency templates keep all features operational.

## Roadmap

- [ ] Capture `docs/screenshots/*.png` assets from running dev server
- [ ] Connect live municipal OpenAQ / PurpleAir telemetry streams
- [ ] Persist user pledges and room profiles to Cloud Firestore under `firestore.rules`
- [ ] Add PWA offline service worker caching for low-connectivity regions

## Contributing

1. Run `npm install` and make changes on a feature branch.
2. Ensure `npm run validate` (`lint`, `typecheck`, `format:check`, `test:run`, `build`) passes with zero warnings.
3. Open a pull request with updated tests and documentation.

## License

Released under the [Vayura Public License](LICENSE).
