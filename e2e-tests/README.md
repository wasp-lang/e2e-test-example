# e2e tests with Playwright

[Playwright](https://playwright.dev/) e2e tests for this Wasp app.

## Running the tests locally

Install the test dependencies and Playwright's browser:

```shell
cd e2e-tests
npm install
npx playwright install chromium
```

Then run the tests:

```shell
npm test
```

Playwright starts the app with `wasp db migrate-dev && wasp dev` and stops it after the tests. If the app is already running with `wasp dev`, the tests use it instead.

To run the tests in Playwright's UI mode, use `npm run test:ui`.

## Running the tests in CI

[e2e-tests.yml](../.github/workflows/e2e-tests.yml) runs the tests in GitHub Actions on every push to `main` and every pull request against it. This repo tests against the latest build of Wasp's `main` branch. To test against a published Wasp version, run the workflow manually and enter the version.

To run the tests in your own project:

1. Copy this `e2e-tests` directory and the `.github/workflows/e2e-tests.yml` file into your project.
2. Set `WASP_VERSION` in `e2e-tests.yml` to the Wasp version your app uses, e.g. `0.27.0`.
3. Add the env vars your app needs to the "Run Playwright tests" step of `e2e-tests.yml`. Keep the secret ones in your repository's Actions secrets.

If your app uses email auth, set `SKIP_EMAIL_VERIFICATION_IN_DEV=true` so the tests can log in without clicking the verification link. The workflow already sets it. When you run the tests locally, put it in your `.env.server`.
