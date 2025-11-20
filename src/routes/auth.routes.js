import { Router } from 'express'
import { users as demoUsers } from '../config/authDemo.js'
import { issueToken } from '../middlewares/auth.js'
import bcrypt from 'bcryptjs'
import { pool } from '../config/db.js'

const r = Router()

function roleFromId(role_id) {
  switch (Number(role_id)) {
    case 1: return 'ADMIN'
    case 2: return 'LANDLORD'
    case 3: return 'TENANT'
    default: return 'TENANT'
  }
}

function buildUserFromRow(row) {
  const role = roleFromId(row.role_id)
  return {
    user_id: row.user_id,
    email: row.email,
    name: row.name,
    phone: row.phone,
    role_id: row.role_id,
    role,
    is_active: row.is_active,
    allowed_apartments: 'ALL',
  }
}

r.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    const normalizedEmail = String(email || '').trim().toLowerCase()
    const passStr = String(password || '')

    if (!normalizedEmail || !passStr) {
      return res.status(400).json({ error: 'Trūksta prisijungimo duomenų' })
    }

    const demo = demoUsers.find(
      u => u.email === normalizedEmail && u.password === passStr
    )
    if (demo) {
      const token = issueToken(demo)
      return res.json({ token, user: demo })
    }

    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail],
    )

    if (!rows.length) {
      return res.status(401).json({ error: 'Neteisingi prisijungimo duomenys' })
    }

    const row = rows[0]

    const dbHash = row.password_hash
    const hashStr =
      typeof dbHash === 'string'
        ? dbHash
        : (dbHash ? dbHash.toString() : '')

    let ok = false
    try {
      ok = await bcrypt.compare(passStr, hashStr)
    } catch (e) {
      console.error('bcrypt compare error', e)
      ok = false
    }

    if (!ok) {
      return res.status(401).json({ error: 'Neteisingi prisijungimo duomenys' })
    }

    const user = buildUserFromRow(row)
    const token = issueToken(user)
    return res.json({ token, user })
  } catch (e) {
    console.error('Login error', e)
    return res.status(500).json({ error: 'Serverio klaida prisijungiant' })
  }
})

r.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body || {}

    const normalizedEmail = String(email || '').trim().toLowerCase()
    const nameStr = String(name || '').trim()
    const phoneStr = String(phone || '').trim()
    const passStr = String(password || '')

    if (!nameStr || !normalizedEmail || !passStr) {
      return res.status(400).json({ error: 'Trūksta registracijos duomenų' })
    }

    if (passStr.length < 6) {
      return res.status(400).json({ error: 'Slaptažodis turi būti bent 6 simbolių' })
    }

    const [existing] = await pool.query(
      'SELECT user_id FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail],
    )
    if (existing.length) {
      return res.status(400).json({ error: 'Vartotojas su tokiu el. paštu jau egzistuoja' })
    }

    const password_hash = await bcrypt.hash(passStr, 12)
    const role_id = 3
    const is_active = 1

    const [result] = await pool.query(
      `INSERT INTO users (email, name, phone, role_id, is_active, password_hash)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [normalizedEmail, nameStr || null, phoneStr || null, role_id, is_active ? 1 : 0, password_hash],
    )

    const newId = result.insertId
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE user_id = ? LIMIT 1',
      [newId],
    )

    const user = buildUserFromRow(rows[0])
    const token = issueToken(user)
    return res.status(201).json({ token, user })
  } catch (e) {
    console.error('Register error', e)
    return res.status(500).json({ error: 'Serverio klaida registruojant vartotoją' })
  }
})

export default r
