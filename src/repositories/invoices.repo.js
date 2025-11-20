import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM invoices ORDER BY invoice_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM invoices WHERE invoice_id=?',[id]); return rows[0]||null; }
