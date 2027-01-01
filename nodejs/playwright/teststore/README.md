# TestStore Example — @testrelic/playwright-analytics

Playwright E2E tests against the public **TestStore** demo storefront
(`https://teststore.azurewebsites.net/`, WordPress + WooCommerce / Storefront
theme), demonstrating homepage loading, product search, and add-to-cart flows
with the TestRelic analytics reporter.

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
| `tests/homepage.spec.ts` | Homepage load, store name, category section, featured products |
| `tests/search.spec.ts` | Product search (`?s=samsung`), results page, matching product |
| `tests/add-to-cart.spec.ts` | Add a simple product to the cart, verify the cart page + totals |

## Site

- **URL:** `https://teststore.azurewebsites.net/`
- **Page title:** `teststore – teststore`
- **Platform:** WordPress + WooCommerce (Storefront theme)
- Characteristic flows verified live before writing the tests:
  - Search: `?s=t-shirt` → "Search Results for: t-shirt" listing page
  - Add to cart: Samsung Galaxy Grand Prime Plus (product id 165) → cart shows ₨14,399.00
  - Login: `My account` → username/password login form

## Notes

- Specs use standard Playwright `test` / `expect`. The TestRelic navigation
  timeline, API tracking, network stats and HTML report are wired through the
  `@testrelic/playwright-analytics` reporter in `playwright.config.ts`
  (same as the other examples; cloud upload is optional via `TESTRELIC_API_KEY`).
- `playwright.config.ts` loads the repo-root `.env` (`../../../.env`) and calls
  the shared `scripts/apply-testrelic-staging-env.mjs` helper. That helper lives
  at the repo root, so the import path is **three levels up** from this example
  (`../../../scripts/...`), not the two levels used by the older examples.
