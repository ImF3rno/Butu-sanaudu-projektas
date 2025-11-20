import bcrypt from "bcryptjs";
import { pool } from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";

const scrubUser = (row) => {
  if (!row) return row;
  const { password_hash, ...safe } = row;
  return safe;
};

export const list = asyncHandler(async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM users ORDER BY user_id DESC"
  );
  res.json(rows.map(scrubUser));
});

export const getById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query(
    "SELECT * FROM users WHERE user_id = ?",
    [id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(scrubUser(rows[0]));
});

export const create = asyncHandler(async (req, res) => {
  const { email, name, phone, role_id, role_code, is_active } = req.body;
  const password = req.body.password ?? "";

  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "Email ir password yra privalomi." });
  }
  if (String(password).trim().length < 6) {
    return res
      .status(400)
      .json({ error: "Slaptažodis turi būti bent 6 simbolių." });
  }

  const password_hash = await bcrypt.hash(String(password), 12);

  const finalRoleId =
    role_id != null && role_id !== ""
      ? Number(role_id)
      : role_code != null && role_code !== ""
      ? Number(role_code)
      : 3;

  const isActiveNum = is_active ? 1 : 0;

  const [result] = await pool.query(
    `INSERT INTO users (email, name, phone, role_id, is_active, password_hash)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [email, name ?? null, phone ?? null, finalRoleId, isActiveNum, password_hash]
  );

  const [rows] = await pool.query(
    "SELECT * FROM users WHERE user_id = ?",
    [result.insertId]
  );
  res.status(201).json(scrubUser(rows[0]));
});

export const update = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const {
    email,
    name,
    phone,
    role_id,
    role_code,
    is_active,
  } = req.body;
  const password = req.body.password;

  const fields = [];
  const values = [];

  if (email !== undefined) {
    fields.push("email = ?");
    values.push(email);
  }
  if (name !== undefined) {
    fields.push("name = ?");
    values.push(name);
  }
  if (phone !== undefined) {
    fields.push("phone = ?");
    values.push(phone === "" ? null : phone);
  }

  if (role_id !== undefined || role_code !== undefined) {
    const finalRoleId =
      role_id != null && role_id !== ""
        ? Number(role_id)
        : role_code != null && role_code !== ""
        ? Number(role_code)
        : null;

    if (finalRoleId != null) {
      fields.push("role_id = ?");
      values.push(finalRoleId);
    }
  }

  if (is_active !== undefined) {
    fields.push("is_active = ?");
    values.push(is_active ? 1 : 0);
  }

  if (password !== undefined && String(password).trim() !== "") {
    if (String(password).trim().length < 6) {
      return res
        .status(400)
        .json({ error: "Naujas slaptažodis turi būti bent 6 simbolių." });
    }
    const password_hash = await bcrypt.hash(String(password), 12);
    fields.push("password_hash = ?");
    values.push(password_hash);
  }

  if (fields.length === 0) {
    return res.status(400).json({ error: "Nėra ką atnaujinti." });
  }

  values.push(id);
  await pool.query(
    `UPDATE users SET ${fields.join(", ")} WHERE user_id = ?`,
    values
  );

  const [rows] = await pool.query(
    "SELECT * FROM users WHERE user_id = ?",
    [id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(scrubUser(rows[0]));
});

export const remove = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM users WHERE user_id = ?", [id]);
  res.status(204).end();
});
