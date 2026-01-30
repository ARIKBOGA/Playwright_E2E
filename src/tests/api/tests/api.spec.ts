import { expect, test } from '../../../fixtures/testFixtures';

test.describe('API - HTTPBin', () => {
  test('should GET /get from httpbin', {tag: '@smoke'}, async ({ apiClient }) => {
    const res = await apiClient.get('https://httpbin.org/get');
    expect(res).toBeTruthy();
    expect(res.url).toContain('httpbin.org');
  });

  test('should POST /post and return JSON', async ({ apiClient }) => {
    const payload = { message: 'hello' };
    const res = await apiClient.post('https://httpbin.org/post', payload);
    expect(res.json).toBeTruthy();
    expect(res.json.message).toBe('hello');
  });
});
