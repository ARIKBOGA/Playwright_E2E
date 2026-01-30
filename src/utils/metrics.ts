import client, { Pushgateway } from 'prom-client';

import { config } from './config';

const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });

export const testRunGauge = new client.Gauge({
  name: 'test_run_status',
  help: 'Status of the last test run (0=fail,1=success)',
  registers: [registry]
});

export async function pushMetrics(jobName = 'playwright_tests') {
  const pushgateway = new Pushgateway(config.pushgateway);
  await pushgateway.pushAdd({ jobName, groupings: { registry: 'playwright_e2e'} });
}

export { registry };
