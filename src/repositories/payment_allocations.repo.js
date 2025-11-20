import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM payment_allocations ORDER BY allocation_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM payment_allocations WHERE allocation_id=?',[id]); return rows[0]||null; }
