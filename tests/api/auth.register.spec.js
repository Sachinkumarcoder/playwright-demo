const {test, expect} = require('@playwright/test');
const {buildRegisterPlayload} = require('../../payloads/authpayload');
const {ROUTES} =  require('../../routes/endpoints');

test.describe('POST /auth/register', () => {
    test('registers a new user and returns a JWT token', async ({request}) => {
        const payload = buildRegisterPlayload();
        const res = await request.post(ROUTES.auth.register, {
            data: payload
        });

        const body = await res.json();

        expect(res.status()).toBe(201);
        expect(res.headers()['content-type']).toContain('application/json');
        expect(body.success).toBe(true);
        expect(body.token).toBeTruthy();
        expect(body.token.split('.')).toHaveLength(3);   // JWT = header.payload.signature
        expect(body.user.email).toBe(payload.email);
        expect(typeof body.user.id).toBe('number');
    });

    test('reject duplicate email', async ({request}) => {
        const payload = buildRegisterPlayload();
        const first = await request.post(ROUTES.auth.register, {
            data: payload
        });
        expect(first.status()).toBe(201);

        const second = await request.post(ROUTES.auth.register, {
            data: payload
        });
        const body = await second.json();
        expect(second.status()).toBe(400);
        expect(body.success).toBe(false);
        expect(body.error).toBe('Email already registered');

    });

    test('rejects invalid email format', async ({request}) => {
        const res = await request.post(ROUTES.auth.register, {
            data: buildRegisterPlayload({email: 'not-an-email'})
        });
        const body = await res.json();

        expect(res.status()).toBe(400);
        expect(body.success).toBe(false);
        expect(body.error).toBe('Validation failed');
        expect(body.details.map((d) => d.field)).toContain('email');
    });
})