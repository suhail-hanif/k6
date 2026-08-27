# K6 Performance Tests

Performance tests for the [DummyJSON](https://dummyjson.com) auth API using [k6](https://k6.io).

## What's being tested

The `test.js` script tests the `POST /auth/login` endpoint with the following assertions:

**HTTP response:**
- Status is 200
- Response time is under 500ms
- Content-Type is JSON
- Body is not empty

**Response body:**
- Access token is present and is a non-empty string
- Refresh token is present and is a non-empty string
- User ID is a number
- Username matches the expected value
- Email is present and valid
- First name and last name are correct
- Gender field is present
- Image URL is present and uses HTTPS

## Prerequisites

- [k6](https://k6.io/docs/get-started/installation/) installed on your machine

## Running the tests

```bash
npm test
```

Or directly with k6:

```bash
k6 run test.js
```

## HTML Report

After each test run, an HTML report is generated at `reports/summary.html`. Open it in your browser to view a formatted summary of the results.

## Load configuration

The test is currently configured in `test.js` with:

| Option | Value |
|---|---|
| Virtual Users | 2 |
| Iterations | 2 |
| Max Duration | 30s |

To change the load profile, update the `options` export in `test.js`:

```js
export const options = {
  vus: 10,
  iterations: 50,
  duration: '60s',
}
```

## CI/CD

Tests run automatically on every push and pull request to `main` via GitHub Actions. The HTML report is uploaded as an artifact after each run and retained for 30 days.

To trigger a manual run, go to the **Actions** tab in GitHub and select **K6 Performance Tests → Run workflow**.
