// tests/transactions.test.js
const request = require('supertest');
const app = require('../src/app');

let token;

describe('Transactions flow', () => {
  beforeAll(async () => {
    // register + login
    const email = `test${Date.now()}@finedge.com`;
    await request(app).post('/users').send({ name: 'Test', email, currency: 'INR' });
    const loginRes = await request(app).post('/users/login').send({ email });
    token = loginRes.body.token;
  });

  it('should create and fetch a transaction', async () => {
    const createRes = await request(app)
      .post('/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'income',
        category: 'salary',
        amount: 50000,
        date: '2025-01-01',
      });

    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.data.id;

    const getRes = await request(app)
      .get(`/transactions/${id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.data.category).toBe('salary');
  });
});
