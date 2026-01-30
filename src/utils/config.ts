import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export const config = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'testuser',
    password: process.env.MYSQL_PASSWORD || 'testpass',
    database: process.env.MYSQL_DATABASE || 'testdb'
  },
  kafka: {
    brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
    clientId: process.env.KAFKA_CLIENT_ID || 'playwright-test'
  },
  pushgateway: process.env.PUSHGATEWAY_URL || 'http://localhost:9091',
  tags: (process.env.TEST_TAGS || 'smoke,regression').split(',').map(t => t.trim())
};
