import { test, expect } from '../../../fixtures/testFixtures';

const TABLE = 'test_users';

test.describe('DB - MySQL', () => {
  test.beforeEach(async ({ dbClient }) => {
    await dbClient.query(`CREATE TABLE IF NOT EXISTS ${TABLE} (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100));`);
  });

  test.afterEach(async ({ dbClient }) => {
    await dbClient.query(`TRUNCATE TABLE ${TABLE};`);
  });

  test('should insert and query data', async ({ dbClient }) => {
    await dbClient.query(`INSERT INTO ${TABLE} (name) VALUES (?);`, ['Alice']);
    const rows: any[] = await dbClient.query(`SELECT * FROM ${TABLE} WHERE name = ?`, ['Alice']);
    expect(rows.length).toBe(1);
    expect(rows[0].name).toBe('Alice');
  });
});
