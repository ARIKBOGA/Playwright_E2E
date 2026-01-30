import { test as base, expect } from '@playwright/test';
import { Consumer, Kafka, Producer } from 'kafkajs';
import APIClient from '../utils/apiClient';
import { config } from '../utils/config';
import dbClient from '../utils/dbClient';

export const test = base.extend<{
    apiClient: APIClient;
    dbClient: typeof dbClient;
    kafkaProducer: Producer;
    kafkaConsumer: Consumer;
}>({
  apiClient: async ({}, use) => {
    const c = new APIClient(config.baseUrl);
    await use(c);
  },
  dbClient: async ({}, use) => {
    await use(dbClient);
  },
  kafkaProducer: [
    async ({}, use) => {
      const brokers = (process.env.KAFKA_BROKERS || 'localhost:9092').split(',');
      const kafka = new Kafka({ clientId: 'playwright-tests-producer', brokers });
      const producer = kafka.producer();
      await producer.connect();
      await use(producer);
      await producer.disconnect();
    },
    { scope: 'test' }
  ],

  kafkaConsumer: [
    async ({}, use, testInfo) => {
      const brokers = (process.env.KAFKA_BROKERS || 'localhost:9092').split(',');
      const kafka = new Kafka({ clientId: 'playwright-tests-consumer', brokers });
      // ensure a unique group per worker/test to avoid offsets interference
      const groupId = `playwright-group-${testInfo.workerIndex}-${Date.now()}`;
      const consumer = kafka.consumer({ groupId });
      await consumer.connect();
      await use(consumer);
      try {
        await consumer.disconnect();
      } catch {
        /* ignore disconnect errors */
      }
    },
    { scope: 'test' }
  ]
});

export { expect };
