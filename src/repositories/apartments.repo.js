import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM apartments ORDER BY apartment_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM apartments WHERE apartment_id=?',[id]); return rows[0]||null; }
