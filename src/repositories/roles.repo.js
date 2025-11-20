import { pool } from '../config/db.js';

export async function findAll(){ 
    const [rows]=await pool.query(
        'SELECT * FROM roles ORDER BY role_id'
    ); 
return rows; }

export async function findById(id){ 
    const [rows]=await pool.query(
        'SELECT * FROM roles WHERE role_id=?',
        [id]
    );
return rows[0]||null; }
