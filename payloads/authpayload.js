export const buildRegisterPlayload = (overrides = {}) => ({
    email: `user_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`,
    password: 'secret123',
    ...overrides
});