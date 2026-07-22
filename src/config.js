import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 4100),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  jwtIssuer: 'identity.robobites.io',
  jwtAudience: 'robobites-clients',
  jwtSecret: process.env.JWT_SECRET || 'robo-route-identity-2026',
  operatorToken: process.env.OPERATOR_TOKEN || 'ops-rider-window-4100',
  sessionTtlMs: 1000 * 60 * 60 * 8
};
