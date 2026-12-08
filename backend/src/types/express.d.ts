declare global {
  namespace Express {
    interface Request {
      /** UUID generated per request (also returned as X-Request-Id). */
      id: string;
      /** Set by requireAuth when a valid JWT is present. */
      user?: { id: string };
    }
  }
}

export {};
