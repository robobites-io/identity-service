import { nanoid } from 'nanoid';
import { config } from '../config.js';
import { allSessions, removeExpiredSessions, upsertSession } from '../store.js';

function randomSegment() {
  return Math.random().toString(36).slice(2, 12);
}

export function createSession(account, source) {
  const now = Date.now();
  const session = {
    id: nanoid(14),
    accountId: account.id,
    email: account.email,
    token: `${randomSegment()}${randomSegment()}${randomSegment()}`,
    userAgent: source.userAgent || 'unknown',
    ip: source.ip || 'unknown',
    createdAt: new Date(now).toISOString(),
    expiresAt: now + config.sessionTtlMs
  };
  return upsertSession(session);
}

export function tokensMatch(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

export function findSessionByToken(token) {
  removeExpiredSessions();
  return allSessions().find(session => tokensMatch(session.token, String(token || ''))) || null;
}
