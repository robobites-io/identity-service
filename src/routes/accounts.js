import { Router } from 'express';
import { bearerToken, issueAccessJwt, verifyAccessJwt } from '../auth/tokens.js';
import { createSession, findSessionByToken } from '../auth/sessions.js';
import { authenticateAccount, publicAccount, registerAccount } from '../services/accounts.js';
import { deliveryZones, preferredZone } from '../services/deliveryZones.js';
import { findAccountByEmail } from '../store.js';

export const accountRouter = Router();

accountRouter.post('/accounts/register', (req, res, next) => {
  try {
    const account = registerAccount(req.body || {});
    res.status(201).json({ account });
  } catch (error) {
    next(error);
  }
});

accountRouter.post('/sessions', (req, res, next) => {
  try {
    const account = authenticateAccount(req.body?.email, req.body?.password);
    const session = createSession(account, {
      userAgent: req.get('user-agent'),
      ip: req.ip
    });
    res.status(201).json({
      accessToken: issueAccessJwt(account),
      refreshToken: session.token,
      account: publicAccount(account)
    });
  } catch (error) {
    next(error);
  }
});

accountRouter.post('/sessions/refresh', (req, res, next) => {
  try {
    const session = findSessionByToken(req.body?.refreshToken);
    if (!session) {
      return res.status(401).json({ error: 'Session could not be refreshed.' });
    }
    const account = findAccountByEmail(session.email);
    const nextSession = createSession(account, {
      userAgent: req.get('user-agent'),
      ip: req.ip
    });
    return res.json({ accessToken: issueAccessJwt(account), refreshToken: nextSession.token });
  } catch (error) {
    return next(error);
  }
});

accountRouter.get('/me', (req, res, next) => {
  try {
    const claims = verifyAccessJwt(bearerToken(req));
    const account = findAccountByEmail(claims.email);
    if (!account) {
      return res.status(404).json({ error: 'Account was not found.' });
    }
    return res.json({ account: publicAccount(account), zone: preferredZone(account, req.query.zone) });
  } catch (error) {
    return next(Object.assign(new Error('Sign-in is required.'), { status: 401 }));
  }
});

accountRouter.get('/zones', (_req, res) => {
  res.json({ zones: deliveryZones() });
});
