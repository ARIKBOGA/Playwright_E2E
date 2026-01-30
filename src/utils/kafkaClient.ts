import { Kafka, Producer, Consumer } from 'kafkajs';
import { config } from './config';
import logger from './logger';

const kafka = new Kafka({
  clientId: config.kafka.clientId,
  brokers: config.kafka.brokers
});

export function createProducer(): Producer {
  return kafka.producer();
}

export function createConsumer(groupId = 'playwright-test-group'): Consumer {
  return kafka.consumer({ groupId });
}

export async function produce(topic: string, messages: { key?: string; value: string }[]) {
  const producer = createProducer();
  await producer.connect();
  await producer.send({ topic, messages });
  await producer.disconnect();
  logger.info(`Produced ${messages.length} messages to ${topic}`);
}

export default { createProducer, createConsumer, produce };
