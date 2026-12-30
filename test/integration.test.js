const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const { createApp } = require('../src/app');

test('GET /health responds ok', async () => {
  const res = await request(createApp()).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('POST /tasks then GET /tasks returns the task', async () => {
  const app = createApp();
  await request(app).post('/tasks').send({ title: 'Demo' }).expect(201);
  const res = await request(app).get('/tasks').expect(200);
  assert.strictEqual(res.body[0].title, 'Demo');
});

test('POST /tasks without a title returns 400', async () => {
  await request(createApp()).post('/tasks').send({}).expect(400);
});
