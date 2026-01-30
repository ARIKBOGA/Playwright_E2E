const client = require('prom-client');
const Pushgateway = require('prometheus-pushgateway');
const url = process.env.PUSHGATEWAY_URL || 'http://localhost:9091';
const status = process.argv[2] === '1' ? 1 : 0;

const registry = new client.Registry();
const g = new client.Gauge({ name: 'test_run_status', help: 'Status of last test run', registers: [registry] });

g.set(status);

const pushgateway = new Pushgateway(url);
pushgateway.pushAdd({ jobName: 'playwright_tests', registry }, function (err, resp, body) {
  if (err) {
    console.error('Failed to push metrics', err);
    process.exit(2);
  }
  console.log('Pushed metrics with status', status);
  process.exit(0);
});
