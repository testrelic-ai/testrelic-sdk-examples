# Blazedemo Example — @testrelic/playwright-analytics

Playwright tests against [BlazeDemo](https://blazedemo.com) (BlazeMeter's public sample travel-booking app) demonstrating the full booking flow: flight form → flight list → payment form → purchase confirmation.

> **Note on navigation:** Blazedemo pages never fire the browser `load` event (a hanging resource). All `page.goto` calls in the specs therefore use `waitUntil: 'domcontentloaded'`, and navigation is asserted with `waitForURL` plus DOM assertions — never with `waitForLoadState('load')`.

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
| `homepage.spec.ts` | Flight booking form: origin/destination dropdowns, default cities, Find Flights button, page title |
| `booking.spec.ts` | Full booking (select route → pick flight → pay with fake card → confirmation with ticket id); re-book with a different route |
