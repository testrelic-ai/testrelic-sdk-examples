# Swag Labs Example — @testrelic/playwright-analytics

Playwright tests against [Swag Labs](https://www.saucedemo.com) — Sauce Labs' public demo store — demonstrating this repo's first real **SaaS-login** flow: an authenticated login against a hosted URL, a negative (locked-out) login case, and an authenticated spec that reuses the saved session via Playwright **`storageState`** instead of logging in twice.

## Setup

```bash
npm install
npx playwright install chromium
```

## Configuration (all env-overridable)

| Variable | Default | Purpose |
|---|---|---|
| `SAASDEMO_BASE_URL` | `https://www.saucedemo.com` | Base URL of the store under test |
| `SAASDEMO_USER` | `standard_user` | Demo user for the login |
| `SAASDEMO_PASSWORD` | `secret_sauce` | Demo password for the login |

Credentials are read from the environment with the published demo values as fallback — nothing is hardcoded. Set them in the repo-root `.env` (see [`.env.example`](../../.env.example)); the `playwright.config.ts` also resolves `baseURL` from `SAASDEMO_BASE_URL`.

### Published Swag Labs demo-user matrix

| Username | Password | Behaviour |
|---|---|---|
| `standard_user` | `secret_sauce` | Logs in; full store |
| `locked_out_user` | `secret_sauce` | Rejected: “Epic sadface: Sorry, your user is locked out!” |
| `problem_user` | `secret_sauce` | Logs in, but the app misbehaves (cart/order glitches) |
| `performance_glitch_user` | `secret_sauce` | Very slow page loads |
| `error_user` | `secret_sauce` | Login may fail intermittently |
| `visual_user` | `secret_sauce` | Sixth pre-provisioned user listed on the login page (UI-variant for visual testing) |

## Run

```bash
npx playwright test
```

Run order (`workers: 1`):

1. `auth.setup.ts` (project `setup`) logs in once and saves `.auth/swaglabs-state.json`.
2. `login.spec.ts` (project `login`) runs **without** a stored session — it tests the login itself (valid + locked-out).
3. `cart.spec.ts` (project `logged-in`) loads the saved `storageState` and adds an item to the cart **without a second login**.

The analytics report is written to `./test-results/analytics-timeline.json`. The saved session in `.auth/` is gitignored.

## Tests

| File | Project | What it covers |
|---|---|---|
| `auth.setup.ts` | `setup` | Logs in as `SAASDEMO_USER` and persists the session (`storageState`) |
| `login.spec.ts` | `login` | A valid login lands on the inventory page; `locked_out_user` shows the locked-out error |
| `cart.spec.ts` | `logged-in` | Reuses the saved session; adds an item to the cart and asserts the cart badge |

## Cloud

Same as the other Playwright examples: a `cloud` block in `playwright.config.ts` (`apiKey: process.env.TESTRELIC_API_KEY`, `upload: 'both'`) plus the committed [`.testrelic/testrelic-config.json`](.testrelic/testrelic-config.json) (distinct project `playwright-swaglabs`). See the [Playwright examples README](../README.md) for cloud / staging setup.
