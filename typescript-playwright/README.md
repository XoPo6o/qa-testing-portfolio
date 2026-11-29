# TypeScript Playwright UI Tests

A legacy UI automation example for an e-commerce ordering flow. The project is being hardened before it is treated as a runnable portfolio suite.

## Stack

- TypeScript
- Playwright Test
- Page Object Model

## Safety gate

The tests target a configurable environment. They do not use a production URL or account details by default.

Before any browser navigation or authentication, the suite requires all of the following environment variables:

- `WASABI_BASE_URL` — an authorized sandbox URL
- `WASABI_TEST_PHONE` — a dedicated test account phone
- `WASABI_TEST_PIN` — a dedicated test account PIN
- `WASABI_ALLOW_ORDER_FLOW=true` — explicit opt-in for the sandbox flow

Without these values, the tests are skipped before they navigate to a website.

Do not point this suite at production. Use a dedicated sandbox and test account only. The current scenarios prepare cart/order forms and select payment methods; they do not submit a final order.

## Setup

```bash
npm ci
npx playwright install
```

## Configure a sandbox

Export values in your local shell; do not commit credentials:

```bash
export WASABI_BASE_URL="YOUR_AUTHORIZED_SANDBOX_URL"
export WASABI_TEST_PHONE="YOUR_TEST_PHONE"
export WASABI_TEST_PIN="YOUR_TEST_PIN"
export WASABI_ALLOW_ORDER_FLOW="true"
```

## Commands

List tests without running them:

```bash
npm run test:list
```

Run the suite only after the sandbox and test account are configured:

```bash
npm test
```

Open the HTML report:

```bash
npm run test:report
```

## CI policy

GitHub Actions performs dependency installation and test discovery only. It does not authenticate, visit the live service, or execute ordering flows. Full browser execution remains an explicitly authorized sandbox-only action.

## Current limitations

- The existing e-commerce flow still needs stronger assertions for cart and payment state.
- Some selectors are tightly coupled to the current UI.
- The suite is not considered a verified passing regression suite until it is run against a dedicated sandbox.
