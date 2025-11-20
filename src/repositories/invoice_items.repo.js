import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM invoice_items ORDER BY item_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM invoice_items WHERE item_id=?',[id]); return rows[0]||null; }
