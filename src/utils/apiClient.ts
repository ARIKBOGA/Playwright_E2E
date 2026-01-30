import axios, { AxiosInstance } from 'axios';
import axiosRetry from 'axios-retry';
import logger from './logger';

export class APIClient {
  private client: AxiosInstance;

  constructor(baseURL?: string, headers: Record<string, string> = {}) {
    this.client = axios.create({ baseURL, headers, timeout: 15000 });
    axiosRetry(this.client, { retries: 3, retryDelay: axiosRetry.exponentialDelay });
  }

  async get<T = any>(url: string, config = {}) {
    logger.debug(`API GET ${url}`);
    const res = await this.client.get<T>(url, config);
    return res.data;
  }

  async post<T = any>(url: string, body?: any, config = {}) {
    logger.debug(`API POST ${url}`);
    const res = await this.client.post<T>(url, body, config);
    return res.data;
  }

  async put<T = any>(url: string, body?: any, config = {}) {
    logger.debug(`API PUT ${url}`);
    const res = await this.client.put<T>(url, body, config);
    return res.data;
  }

  async delete<T = any>(url: string, config = {}) {
    logger.debug(`API DELETE ${url}`);
    const res = await this.client.delete<T>(url, config);
    return res.data;
  }

  async patch<T = any>( url: string, body?:any, config = {}) {
    logger.debug(`API PATCH ${url}`);
    const res = await this.client.patch<T>(url, body, config);
    return res.data;
  }
}

export default APIClient;
