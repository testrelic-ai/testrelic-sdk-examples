# Books to Scrape Example — @testrelic/playwright-analytics

Playwright E2E tests against [books.toscrape.com](https://books.toscrape.com/), the well-known public web-scraping sandbox, demonstrating the analytics timeline on a stable demo catalogue.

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
| `homepage.spec.ts` | All-products grid: 20 book cards, each with title, price and stock status |
| `book-detail.spec.ts` | Opening a book from the grid shows its full title, price and availability |
| `category.spec.ts` | Clicking a sidebar category (Poetry) shows the filtered book grid |

## Notes

- All tests are tagged `@e2e` for the analytics `testType` metadata.
- Specs import from `@playwright/test` (rather than the siblings' `@testrelic/playwright-analytics/fixture` wrapper) so they also run under the TestRelic cloud test runner; the analytics reporter is wired in `playwright.config.ts`.
- Target site: `https://books.toscrape.com/` (page title "All products | Books to Scrape - Sandbox"). The site's price-sort (`?sorting=price`) and `/page/N/` pagination are not reliable on this instance, so the tests exercise the grid, book-detail and category flows instead.
- `playwright.config.ts` uses the repo-root (`../../../`) paths for `.env` and `scripts/apply-testrelic-staging-env.mjs`.
