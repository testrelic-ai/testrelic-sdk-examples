# Testable Example — @testrelic/playwright-analytics

Playwright E2E tests against the public [testable.io](https://testable.io) marketing site, demonstrating page-load tracking, CTA link assertions, and cross-page navigation on a content-heavy marketing page.

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npx playwright test
```

The analytics report will be written to `./test-results/analytics-timeline.json`.

## Tests

| File | What it covers |
|---|---|
| `homepage.spec.ts` | Homepage load, title, hero heading, "Schedule a demo" / "Start free" CTA links |
| `product-pages.spec.ts` | "Explore Testing" cross-page navigation, monitoring page load and free-tier heading |

The site shows a cookie-consent banner; each test dismisses it with "Accept All" when present before asserting.

## Metadata Features Demonstrated

- **`testType: 'e2e'`** — Tests tagged `@e2e` (per-describe)
- **`testId`** — Auto-generated deterministic hash per test
- **`filePath`**, **`suiteName`** — Auto-extracted from test location
