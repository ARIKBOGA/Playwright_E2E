import { test, expect } from '../../../fixtures/testFixtures';

const TOPIC = 'test-topic';

test.describe('Kafka - produce/consume', () => {
  test('should produce and consume message', async ({ kafkaProducer, kafkaConsumer }) => {
    await kafkaConsumer.subscribe({ topic: TOPIC, fromBeginning: true });

    const messages: any[] = [];

    const runPromise = kafkaConsumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        messages.push(message.value?.toString());
      }
    });

    await kafkaProducer.send({ topic: TOPIC, messages: [{ value: JSON.stringify({ hello: 'world' }) }] });

    // wait up to 5s for the message
    const start = Date.now();
    while (messages.length === 0 && Date.now() - start < 5000) {
      await new Promise(r => setTimeout(r, 200));
    }

    expect(messages.length).toBeGreaterThan(0);
    expect(JSON.parse(messages[0]).hello).toBe('world');

    // stop consumer run
    await kafkaConsumer.stop();
    await runPromise;
  });
});
