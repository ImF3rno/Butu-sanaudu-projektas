import * as repo from '../repositories/v_invoice_balance.repo.js';

export async function list(req, res){
  const rows = await repo.findAll();
  res.json(rows);
}

export async function get(req, res){
  const row = await repo.findByInvoiceId(Number(req.params.id));
  if (!row) return res.status(404).json({ error: 'v_invoice_balance not found' });
  res.json(row);
}
