import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM expense_categories ORDER BY category_id'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM expense_categories WHERE category_id=?',[id]); return rows[0]||null; }
