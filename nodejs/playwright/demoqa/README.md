# DemoQA Example — @testrelic/playwright-analytics

Playwright tests against [DemoQA](https://demoqa.com) (the TOOLSQA public UI-testing sample site) demonstrating form validation, login flows, and tab switching.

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
| `login.spec.ts` | Invalid-credential error message |
| `tabs.spec.ts` | Default tab state, switching tabs, disabled "More" tab |

## Notes

- DemoQA serves constantly-refreshing AdSense iframes that overlay the page and make elements unactionable. Every test therefore blocks the ad networks (`googleadservices.com`, `googlesyndication.com`, `googletagservices.com`, `doubleclick.net`) with `page.route(...).abort()` before navigating, which keeps the pages stable and fast.
- The site's legacy demo account (`demoqa` / `demoqa`) is currently rejected with the same invalid-credential error, so the sample covers the validation path rather than a successful login.

## Metadata Features Demonstrated (Schema 1.1.0)

- **`testType: 'e2e'`** — All tests tagged `@e2e` at the describe block level
- **`testId`** — Auto-generated deterministic hash per test
- **`filePath`**, **`suiteName`** — Auto-extracted from test location
