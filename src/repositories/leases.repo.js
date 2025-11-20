import { pool } from '../config/db.js';
export async function findAll(){ const [rows]=await pool.query('SELECT * FROM leases ORDER BY lease_id DESC'); return rows; }
export async function findById(id){ const [rows]=await pool.query('SELECT * FROM leases WHERE lease_id=?',[id]); return rows[0]||null; }
