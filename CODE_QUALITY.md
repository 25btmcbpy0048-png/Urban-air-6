# Code Quality Manifest — AeroGuard AI

> **Repository:** AeroGuard AI — Urban Air Quality & Smog Public Health Assistant  
> **Verification Command:** `npm run validate` (`lint`, `typecheck`, `format:check`, `test:run`, `build`)

---

## 1. Architectural Layer Segregation

AeroGuard AI enforces strict layer segregation across UI presentation, state management, custom hooks, pure mathematical compute, services, and the Express 5 backend.

```text
src/
├── components/          # Memoized React presentation components (React.memo)
│   ├── Dashboard/       # AirTelemetryDashboard, TelemetryHeroBanner, PollutantSparklinePanel, SmogHeatmap
│   ├── Routine/         # DailyRoutineOptimizer, PersonaSelectorGrid, RoutineSummaryCards, RoutineTimeline
│   ├── Transit/         # TransitPlanner, TransitComparisonTable
│   ├── IAQ/             # IAQCenter, RoomCadrCalculator, WindowSchedule, DIYHackGrid
│   ├── Community/       # CommunityHub, CollectiveImpactBanner, AdvisoryBroadcastPanel, PledgeCard
│   ├── Navigation/      # Header (shell, tablist, language & accessibility selectors)
│   └── shared/          # Sparkline, ZoneCard, AlertBanner
├── context/             # AppContext.tsx (provider), appContextObject.ts, useAppContext.ts, appContextReducers.ts, types.ts
├── hooks/               # Custom domain hooks (useAirAnalytics, useExposureRouting)
├── lib/                 # Pure algorithmic compute & domain constants (0 side effects, 0 DOM dependencies)
│   ├── compute/         # index.ts, asserts, aqiBreakpoints, cadrCalculations, commuteDose, dijkstraRouter, meteorology, pollutantBreakdown
│   └── constants/       # index.ts, zones, personas, iaq, community, translations, thresholds
├── services/            # apiService.ts (ApiClientError + typed fetch), storageService.ts (safeParse<T>)
├── test/                # 9 Vitest test suites (89 automated tests)
└── types/               # Centralized TypeScript definitions (telemetry, routine, community, api)
server/                  # aiService.ts, cache.ts, errors.ts (AppError), logger.ts, middleware.ts, validators.ts
server.ts                # Express 5 backend gateway with Helmet, CORS, SHA-256 LRU cache, and Gemini AI
```

### Layer Rules Enforced

1. **`src/lib/compute/` (Pure Compute Engine):**
   - Zero React imports, zero browser DOM references, zero network/side effects.
   - Deterministic mathematical functions: EPA linear piecewise interpolation, single-compartment CADR decay models, Dijkstra graph traversal, temperature inversion lapse rates, and pollutant breakdowns.
2. **`src/services/storageService.ts` & `src/services/apiService.ts`:**
   - `safeParse<T>()` with fallback guarantees against malformed JSON or corrupted browser storage.
   - `ApiClientError` for consistent typed HTTP client error handling.
3. **`src/types/`:**
   - Central repository for shared client/server contracts, union types (`SensitivityLevel`, `SlotRecommendation`, `RiskLevel`), and enums (`AQICategory`, `PollutantType`, `TransitMode`, `Language`, `AccessibilityMode`, `TabId`).
4. **`src/components/` & `src/context/`:**
   - Presentation components are wrapped in `React.memo` and consume context via `useAppContext` (`src/context/useAppContext.ts`).

---

## 2. TypeScript Compiler Configuration & Strictness

Typechecking is enforced via `npm run typecheck` (`tsc -p tsconfig.json --noEmit && tsc -p tsconfig.test.json --noEmit`):

- `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`
- `noUncheckedIndexedAccess: true`
- `noImplicitReturns: true`
- `noImplicitOverride: true`
- `forceConsistentCasingInFileNames: true`
- `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`
- `tsconfig.json` covers `src/`, `server/`, `server.ts`, and `vite.config.ts`; `tsconfig.test.json` extends it to cover `src/test/` with `vitest/globals` types.

---

## 3. Linter & Formatting Standards

- **Oxlint (`npm run lint`):** Runs `oxlint --deny-warnings` with plugins `react`, `typescript`, `oxc`, `jsx-a11y`, `correctness: "error"`, `suspicious: "warn"`, `no-console` (allowed only in `server/logger.ts`), `typescript/no-explicit-any`, `typescript/no-non-null-assertion`, `eqeqeq`, `prefer-const`, `no-var`, `no-unused-vars`, `react/jsx-key`, and `react/exhaustive-deps`. Zero lint-disable comments exist in the codebase.
- **Prettier (`npm run format:check`):** Configured via `.prettierrc` matching `.editorconfig` (2-space indent, LF line endings, single quotes, semicolons).
- **CI & Pre-commit:** Both `.github/workflows/ci.yml` and `.pre-commit-config.yaml` enforce `lint`, `typecheck`, `format:check`, `test:run`, and `build`.
