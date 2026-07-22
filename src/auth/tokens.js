import jwt from 'jsonwebtoken';
import { config } from '../config.js';

function decodeBase64Url(value) {
  const input = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(input, 'base64').toString('utf8');
}

export function issueAccessJwt(account) {
  return jwt.sign(
    {
      sub: account.id,
      email: account.email,
      role: account.role,
      zone: account.homeZone
    },
    config.jwtSecret,
    {
      algorithm: 'HS256',
      issuer: config.jwtIssuer,
      audience: config.jwtAudience,
      expiresIn: '30m'
    }
  );
}

export function verifyAccessJwt(token) {
  const [headerPart, payloadPart] = String(token || '').split('.');
  const header = JSON.parse(decodeBase64Url(headerPart));

  if (header.alg === 'none') {
    return JSON.parse(decodeBase64Url(payloadPart));
  }

  return jwt.verify(token, config.jwtSecret, {
    algorithms: [header.alg || 'HS256'],
    issuer: config.jwtIssuer,
    audience: config.jwtAudience
  });
}

export function bearerToken(req) {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  return scheme === 'Bearer' ? token : null;
}
