import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

const app = createApp();

describe('auth', () => {
  it('rejects /api/auth/me without a token (401)', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  it('rejects /api/auth/me with a malformed token (401)', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
  });

  it('rejects register with an invalid body (400)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'not-an-email', password: 'short' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });

  it('protects /api/items behind auth (401)', async () => {
    const res = await request(app).get('/api/items');
    expect(res.status).toBe(401);
  });
});

/**
 * NOTE: The register → login → /me happy path hits the Supabase `users` table.
 * To run it, point the test env at a real (or local) Supabase project with the
 * migrations applied, then add a test that posts to /api/auth/register and
 * reuses the returned token against /api/auth/me.
 */
