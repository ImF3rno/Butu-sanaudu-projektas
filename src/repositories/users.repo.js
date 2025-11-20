import { pool } from '../config/db.js';

export async function findAll() {
  const [rows] = await pool.query(
    'SELECT user_id, name, email, role_id, phone, is_active, created_at, updated_at FROM users ORDER BY user_id DESC'
  );
  return rows;
}

export async function findById(id) {
  const [rows] = await pool.query(
    'SELECT user_id, name, email, role_id, phone, is_active, created_at, updated_at FROM users WHERE user_id = ?',
    [id]
  );
  return rows[0] || null;
}
