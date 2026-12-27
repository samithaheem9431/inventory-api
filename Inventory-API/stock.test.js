
const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('./app');

// Test Case 1: Valid stock calculation
test('Valid stock calculation', async () => {
    const response = await request(app)
        .post('/stock')
        .send({
            quantity: 100,
            sold: 30
        });

    assert.equal(response.status, 200);
    assert.equal(response.body.remaining, 90);
});

// Test Case 2: Invalid stock calculation
test('Invalid stock calculation', async () => {
    const response = await request(app)
        .post('/stock')
        .send({
            quantity: 20,
            sold: 30
        });

    assert.equal(response.status, 400);
});
