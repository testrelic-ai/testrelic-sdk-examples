# Magento Demo Store Example — @testrelic/playwright-analytics

Playwright tests against the public Magento 2 (Luma) demo store at <https://demo.mage-os.org>, demonstrating e-commerce navigation tracking: homepage, catalog search, configurable product page, add-to-cart, and mini-cart verification.

## Target store

The canonical demo at <https://magento.softwaretestingboard.com> was **down** when this sample was written (Cloudflare error 526 — invalid origin SSL certificate, on all paths), and <https://www.magentocommerce.com/storefront> was unreachable from the cloud browser (`ERR_HTTP2_PROTOCOL_ERROR`). This example therefore targets the Mage-OS community Luma demo, verified live on 2027-01-01 (page title: **"Home Page"**, notice: "This is a demo store. No orders will be fulfilled.").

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
| `homepage.spec.ts` | Homepage load, demo-store notice, search bar, My Cart link, featured product |
| `search.spec.ts` | Catalog search for "tee", results toolbar count, product link |
| `add-to-cart.spec.ts` | Configurable product (Layla Tee): select size/color, add to cart, mini-cart success message + cart count |

## Notes

- Magento demo stores are slow and may be reset or re-seeded; tests stick to fast, stable flows only (no checkout, no account).
- In Luma, "Add to Cart" on search result tiles is disabled for configurable products — the add-to-cart test goes through the product page.
- This demo carries a reduced Luma catalog (e.g. there is no "Candle"); the tests only rely on verified products (Radiant Tee, Layla Tee, the "tee" search results).
- `playwright.config.ts` uses corrected repo-root-relative paths (`../../../scripts/apply-testrelic-staging-env.mjs`, `../../../.env`); the sibling examples' configs use a path one level short, which a separate PR fixes.
