# Advanced Testing Example — @testrelic/playwright-analytics

API tests against [JSONPlaceholder](https://jsonplaceholder.typicode.com) demonstrating the Playwright Test patterns the [api-testing](../api-testing) example leaves out: `test.each` parameterization, external JSON test data, custom fixtures with setup/teardown, soft assertions and polling, and test lifecycle control — all tracked by TestRelic without launching a browser.

## Setup

```bash
npm install
```

No browser installation needed — this example uses only the Playwright API request client.

## Run

```bash
npx playwright test
```

The analytics report will be written to `./test-results/analytics-timeline.json`.

## Tests

| File | What it covers |
|------|----------------|
| `parameterized.spec.ts` | `test.each` with row arrays, object rows and `%prop` titles, parameterized methods/payloads, parameterized query strings |
| `test-data.spec.ts` | JSON test data files in `test-data/`, cases generated from the files, data attached to the report |
| `fixtures.spec.ts` | Custom fixtures: base URL, a value fixture scoped with `test.use()`, async setup/teardown |
| `soft-assertions.spec.ts` | `expect.soft`, `expect.poll`, `test.step`, multiple captured failures via `test.fail()` |
| `test-lifecycle.spec.ts` | `mode: 'serial'`, conditional `test.skip`, `test.fixme`, `test.slow()`, annotations |

## Notes

- `retries: 1` in `playwright.config.ts` demonstrates Playwright's retry option: a flaky API call is re-run once before it is reported as failed.
- `soft-assertions.spec.ts` includes one intentionally failing test (marked with `test.fail()`) to demonstrate that every failed soft assertion is captured together in a single step — the same pattern as `api-testing/response-assertions.spec.ts`.
- All tests use the `@api` tag plus a pattern tag for correct test type classification in the report.

## Features Demonstrated

- **Parameterization**: `test.each` with row arrays, object rows and `%prop` title placeholders
- **Test data**: JSON files outside the tests folder, test cases generated at load time, data files attached to the report
- **Fixtures**: `base.extend()`, plain and async fixtures, setup/teardown around a test, `test.use()` scoping
- **Soft assertions**: `expect.soft` collecting all failures, `expect.poll` for eventual consistency, `test.step` grouping
- **Lifecycle**: serial describes, conditional `test.skip`, `test.fixme`, `test.slow()`, annotations
