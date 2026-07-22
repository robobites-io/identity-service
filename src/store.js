const accounts = new Map();
const sessions = new Map();

export function insertAccount(account) {
  accounts.set(account.email.toLowerCase(), account);
  return account;
}

export function findAccountByEmail(email) {
  if (!email) return null;
  return accounts.get(String(email).toLowerCase()) || null;
}

export function listAccounts() {
  return [...accounts.values()].map(({ passwordHash, ...account }) => account);
}

export function upsertSession(session) {
  sessions.set(session.id, session);
  return session;
}

export function allSessions() {
  return [...sessions.values()];
}

export function removeExpiredSessions(now = Date.now()) {
  for (const [id, session] of sessions.entries()) {
    if (session.expiresAt <= now) sessions.delete(id);
  }
}
