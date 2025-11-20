
import { pool } from '../config/db.js';

export function sqlList(table, idKey='id') {
  return async function list() {
    const [rows] = await pool.query(`SELECT * FROM \`${table}\` ORDER BY \`${idKey}\` DESC`);
    return rows;
  };
}

export function sqlGet(table, idKey='id') {
  return async function get(id) {
    const [rows] = await pool.query(`SELECT * FROM \`${table}\` WHERE \`${idKey}\` = ?`, [id]);
    return rows[0] || null;
  };
}

function filterPatch(patch, forbidden) {
  const out = {};
  for (const k of Object.keys(patch || {})) {
    if (!forbidden.includes(k)) out[k] = patch[k];
  }
  return out;
}

export function sqlCreate(table, idKey='id', options={}) {
  const { forbiddenOnCreate = [idKey, 'created_at', 'updated_at'], nowTimestamps = true } = options;
  return async function create(patch) {
    const data = filterPatch(patch, forbiddenOnCreate);
    let cols = Object.keys(data);
    let placeholders = cols.map(_ => '?');
    let vals = Object.values(data);

    let extraCols = [];
    let extraVals = [];
    if (nowTimestamps && !('created_at' in data)) { extraCols.push('created_at'); extraVals.push(new Date()); }
    if (nowTimestamps && !('updated_at' in data)) { extraCols.push('updated_at'); extraVals.push(new Date()); }
    cols = cols.concat(extraCols);
    placeholders = placeholders.concat(extraCols.map(_ => '?'));
    vals = vals.concat(extraVals);

    const sql = `INSERT INTO \`${table}\` (${cols.map(c=>`\`${c}\``).join(', ')}) VALUES (${placeholders.join(', ')})`;
    const [result] = await pool.query(sql, vals);
    const newId = result.insertId;
    const [rows] = await pool.query(`SELECT * FROM \`${table}\` WHERE \`${idKey}\` = ?`, [newId]);
    return rows[0] || null;
  };
}

export function sqlUpdate(table, idKey='id', options={}) {
  const { forbiddenOnUpdate = [idKey, 'created_at'], nowTimestamps = true } = options;
  return async function update(id, patch) {
    const data = filterPatch(patch, forbiddenOnUpdate);
    const sets = [];
    const vals = [];
    for (const k of Object.keys(data)) {
      sets.push(`\`${k}\` = ?`);
      vals.push(data[k]);
    }
    if (nowTimestamps) { sets.push('`updated_at` = ?'); vals.push(new Date()); }
    if (sets.length === 0) {
      const [rows] = await pool.query(`SELECT * FROM \`${table}\` WHERE \`${idKey}\` = ?`, [id]);
      return rows[0] || null;
    }
    const sql = `UPDATE \`${table}\` SET ${sets.join(', ')} WHERE \`${idKey}\` = ?`;
    vals.push(id);
    await pool.query(sql, vals);
    const [rows] = await pool.query(`SELECT * FROM \`${table}\` WHERE \`${idKey}\` = ?`, [id]);
    return rows[0] || null;
  };
}

export function sqlDelete(table, idKey='id') {
  return async function remove(id) {
    await pool.query(`DELETE FROM \`${table}\` WHERE \`${idKey}\` = ?`, [id]);
  };
}
