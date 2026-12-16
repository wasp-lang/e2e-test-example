# e2e tests example in Wasp

A [Wasp](https://wasp.sh) todo app with [Playwright](https://playwright.dev/) e2e tests that run in GitHub Actions.

## Running the app

1. Install Node.js 26.13.1 or newer, and Wasp 0.27 with `npm i -g @wasp/cli@0.27`.
2. Start Docker. Wasp runs the development database in it.
3. Run `wasp install`.
4. Run `wasp db migrate-dev`, then `wasp dev`.
5. Open `localhost:3000` in your browser.

## Running the e2e tests

See [e2e-tests/README.md](./e2e-tests/README.md).
