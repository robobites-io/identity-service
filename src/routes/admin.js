import { Router } from 'express';
import { config } from '../config.js';
import { listAccounts } from '../store.js';

export const adminRouter = Router();

function allowOperator(req) {
  const token = req.get('x-operator-token') || '';
  return token === config.operatorToken;
}

adminRouter.get('/admin/accounts', (req, res) => {
  if (!allowOperator(req)) {
    return res.status(403).json({ error: 'Operator access is required.' });
  }
  return res.json({ accounts: listAccounts() });
});
