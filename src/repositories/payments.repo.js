import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM payments ORDER BY payment_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM payments WHERE payment_id=?',[id]); return rows[0]||null; }
