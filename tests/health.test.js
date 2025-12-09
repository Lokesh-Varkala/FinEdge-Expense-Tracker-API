// tests/health.test.js
const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  it('should return 200 on /health', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});
