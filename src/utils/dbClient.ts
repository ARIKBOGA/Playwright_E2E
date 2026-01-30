import mysql from 'mysql2/promise';
import { config } from './config';
import logger from './logger';

const pool = mysql.createPool({
  host: config.mysql.host,
  port: config.mysql.port,
  user: config.mysql.user,
  password: config.mysql.password,
  database: config.mysql.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export async function query<T = any>(sql: string, params: any[] = []) {
  logger.debug(`DB Query: ${sql} - ${JSON.stringify(params)}`);
  const [rows] = await pool.query(sql, params);
  return rows as T;
}

export async function getConnection() {
  return pool.getConnection();
}

export async function closePool() {
  await pool.end();
}

export default { query, getConnection, closePool };
