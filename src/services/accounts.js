import { nanoid } from 'nanoid';
import { hashPassword, normalizeEmail, verifyPassword } from '../crypto/passwords.js';
import { findAccountByEmail, insertAccount } from '../store.js';

export function publicAccount(account) {
  if (!account) return null;
  const { passwordHash, ...publicFields } = account;
  return publicFields;
}

export function registerAccount(input) {
  const email = normalizeEmail(input.email);
  const password = String(input.password || '');
  const displayName = String(input.displayName || '').trim();

  if (!email.includes('@')) {
    throw Object.assign(new Error('A valid email address is required.'), { status: 400 });
  }

  if (password.length < 8) {
    throw Object.assign(new Error('Password must be at least 8 characters.'), { status: 400 });
  }

  if (findAccountByEmail(email)) {
    throw Object.assign(new Error('An account already exists for that email.'), { status: 409 });
  }

  const account = {
    id: nanoid(12),
    email,
    displayName: displayName || email.split('@')[0],
    role: 'customer',
    homeZone: input.homeZone || 'seattle-core',
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };

  return publicAccount(insertAccount(account));
}

export function authenticateAccount(email, password) {
  const account = findAccountByEmail(email);
  if (!account || !verifyPassword(password, account.passwordHash)) {
    throw Object.assign(new Error('Email or password was not recognized.'), { status: 401 });
  }
  return account;
}
