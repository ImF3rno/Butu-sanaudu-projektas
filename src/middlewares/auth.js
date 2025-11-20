import jwt from 'jsonwebtoken'
const SECRET = process.env.JWT_SECRET || 'devsecret'

export function issueToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    req.user = jwt.verify(token, SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}

export function scopedArrayFilter(req, res, next) {
  const original = res.json.bind(res)
  res.json = function (body) {
    try {
      if (Array.isArray(body) && req.user) {
        const hasApt = body.length && typeof body[0] === 'object' && ('apartment_id' in body[0])
        if (hasApt && req.user.role !== 'ADMIN') {
          const allowed = req.user.allowed_apartments
          if (Array.isArray(allowed)) body = body.filter(x => allowed.includes(Number(x.apartment_id)))
          else if (allowed !== 'ALL') body = []
        }
      }
    } catch {}
    return original(body)
  }
  next()
}
