import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM v_invoice_balance ORDER BY invoice_id DESC'); return rows; }
export async function findByInvoiceId(id){ const [rows]=await pool.query('SELECT * FROM v_invoice_balance WHERE invoice_id=?',[id]); return rows[0]||null; }
