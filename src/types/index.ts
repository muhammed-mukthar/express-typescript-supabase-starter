/**
 * SHARED TYPES
 *
 * Includes Express Request augmentation so `req.user` is typed everywhere
 * after the requireAuth middleware runs.
 */

/** Authenticated principal attached to the request by requireAuth. */
export interface AuthUser {
  id: string;
  email: string;
}

/** Shape of the JWT payload we sign and verify. */
export interface JwtPayload {
  sub: string; // user id
  email: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export {};
