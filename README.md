# Playwright E2E Framework (TypeScript)

✅ Modern, production-ready Playwright + TypeScript framework for UI, API, Database (MySQL) and Kafka testing. This repo includes Docker Compose for local dependencies, Prometheus/Grafana for metrics, and GitHub Actions for CI.

---

## Highlights

- Playwright Test runner (parallel execution, retries, traces, screenshots)
- Page Object Model (POM) and component-based UI structure
- API, MySQL DB and Kafka utilities and example tests
- Docker Compose with MySQL, Kafka (with Zookeeper), Prometheus, Pushgateway and Grafana
- GitHub Actions workflow with parallel test execution and artifact uploads
- Prometheus/Grafana integration for metrics and dashboards
- Environment configuration via `.env` and `.env.example`

---

## Getting started (local)

1. Copy `.env.example` to `.env` and update values if needed.

2. Start dependencies:

```bash
./scripts/up.sh
```

3. Install dependencies and run tests:

```bash
npm ci
npx playwright install --with-deps
npm test
```

Run only smoke tests (tags added into test titles with `@smoke` or `@regression`):

```bash
# run tests that have @smoke in the title
npx playwright test --grep "@smoke"
```

4. View Playwright HTML report:

- `reports/playwright-report/index.html`

Run tests in a containerized test-runner (useful for CI):

```bash
# build runner image
docker build -f docker/test.Dockerfile -t playwright-runner .

# run tests (uses same docker network so services are reachable)
docker run --rm -e PUSHGATEWAY_URL=http://pushgateway:9091 --network host playwright-runner
```

5. View Grafana (default credentials `admin/admin`) at: http://localhost:3000

---

## CI / GitHub Actions

The workflow at `.github/workflows/ci.yml` runs on push and PRs to `main`. It:
- Starts Docker Compose services
- Installs dependencies and Playwright browsers
- Runs tests in parallel
- Uploads Playwright HTML report and JUnit files as artifacts

For production, consider setting up a dedicated test runner host or GitHub Runner and secrets for environment variables.

---

## Extending the framework

- Add pages under `src/tests/ui/pages`
- Add UI components under `src/tests/ui/components`
- Add APIs under `src/tests/api` and reuse `src/utils/apiClient.ts`
- Use `src/utils/dbClient.ts` for MySQL queries
- Use `src/utils/kafkaClient.ts` for producing/consuming messages
- Add tests and tag them via `test.describe` and custom metadata if needed

---

## Metrics & Grafana

- Tests push a `test_run_status` metric to Pushgateway (via `src/utils/metrics.ts`)
- Prometheus scrapes Pushgateway; Grafana displays dashboards in `grafana/dashboards`

---

## Notes & Best Practices

- Keep test data isolated and clean up in `afterEach` hooks
- Use small, focused tests for reliability and faster CI runs
- Group smoke tests into a `smoke` tag and run them more frequently
- Use Playwright traces & screenshots for debugging failures

---

## Troubleshooting

- Ensure Docker is running and ports `3306`, `9092`, `9091`, `9090`, `3000` are available
- Use `./scripts/wait-for.sh` to validate services
- Inspect container logs: `docker-compose logs -f`

---

## License

MIT
