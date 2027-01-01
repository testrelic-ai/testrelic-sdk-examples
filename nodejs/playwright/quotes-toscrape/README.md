# Quotes to Scrape Example — @testrelic/playwright-analytics

Playwright tests against [https://quotes.toscrape.com/](https://quotes.toscrape.com/), the public "Quotes to Scrape" practice site, demonstrating quote grid rendering, author page navigation, and pagination.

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
| `quote-grid.spec.ts` | Homepage load, non-empty quote grid, quote/author/tag structure |
| `author-link.spec.ts` | A quote's "(about)" link navigates to the author page |
| `pagination.spec.ts` | The "Next" link advances to page 2 and shows different quotes |

## Notes

quotes.toscrape.com is a static practice site with a stable DOM (`.quote`, `.text`, `.author`, `.tags`, `.pager a.next`). No consent dialogs, bot checks, or region differences are expected.
