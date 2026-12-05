# Playwright API and UI test framework

TypeScript test automation using Playwright Test. It covers the Restful Booker
API and a SauceDemo product checkout.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```sh
npm ci
npx playwright install chromium
```

## Run tests

```sh
npm test
npm run test:api
npm run test:e2e
npm run typecheck
```

The API test uses `https://restful-booker.herokuapp.com`; the UI test uses
`https://www.saucedemo.com` and the site's `standard_user` test account by
default.

## Configuration

Override the defaults with environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `BOOKING_API_BASE_URL` | `https://restful-booker.herokuapp.com` | Restful Booker API base URL |
| `SAUCEDEMO_BASE_URL` | `https://www.saucedemo.com` | SauceDemo application base URL |
| `SAUCEDEMO_USERNAME` | `standard_user` | SauceDemo login username |
| `SAUCEDEMO_PASSWORD` | `secret_sauce` | SauceDemo login password |

Playwright retains traces and screenshots for failing tests. CI runs Chromium
tests with retries enabled.
