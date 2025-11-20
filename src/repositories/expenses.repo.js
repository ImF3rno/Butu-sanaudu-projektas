import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM expenses ORDER BY expense_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM expenses WHERE expense_id=?',[id]); return rows[0]||null; }
