const request = require('supertest');
const app = require('./app');

describe('Application Tests', () => {

    test('Home page should return success', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('Health check should return success', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Application is healthy');
    });

});
