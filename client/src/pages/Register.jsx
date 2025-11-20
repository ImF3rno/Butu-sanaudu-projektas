import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../lib/api'
import { setAuth } from '../lib/auth'
import { TASKS } from '../App.jsx'

const ROLES_BY_KEY = {
  users:['ADMIN'], roles:['ADMIN'], 'db-info':['ADMIN'],
  providers:['ADMIN','LANDLORD'], 'expense-categories':['ADMIN','LANDLORD'],
  leases:['ADMIN','LANDLORD'], expenses:['ADMIN','LANDLORD'],
  invoices:['ADMIN','LANDLORD'], 'invoice-items':['ADMIN','LANDLORD'],
  payments:['ADMIN','LANDLORD'], 'payment-allocations':['ADMIN','LANDLORD'],
  apartments:['ADMIN','LANDLORD','TENANT'], 'invoice-balance':['ADMIN','LANDLORD','TENANT'],
}

const ALL_ROLES = ['ADMIN','LANDLORD','TENANT']

const firstAllowedPath = (role) => (
  TASKS.find(t => (ROLES_BY_KEY[t.key] || ALL_ROLES).includes(role))?.path || '/'
)

export default function Register() {
  const nav = useNavigate()
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [agree, setAgree] = React.useState(false)
  const [err, setErr] = React.useState('')
  const [fieldErrors, setFieldErrors] = React.useState({})

  const validate = () => {
    const fe = {}
    if (!name.trim()) fe.name = 'Vardas yra privalomas'
    if (!email.trim()) {
      fe.email = 'El. paštas yra privalomas'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      fe.email = 'Neteisingas el. pašto formatas'
    }
    if (!phone.trim()) {
      fe.phone = 'Telefono numeris yra privalomas'
    } else if (!/^\+?[0-9\s-]{6,}$/.test(phone.trim())) {
      fe.phone = 'Neteisingas telefono numeris'
    }
    if (!password) {
      fe.password = 'Slaptažodis yra privalomas'
    } else if (password.length < 6) {
      fe.password = 'Slaptažodis turi būti bent 6 simbolių'
    }
    if (!confirmPassword) {
      fe.confirmPassword = 'Pakartokite slaptažodį'
    } else if (confirmPassword !== password) {
      fe.confirmPassword = 'Slaptažodžiai nesutampa'
    }
    if (!agree) {
      fe.agree = 'Turite sutikti su taisyklėmis'
    }
    setFieldErrors(fe)
    return Object.keys(fe).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    if (!validate()) return

    try {
      const data = await api.post('/auth/register', {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
      })
      setAuth(data)
      const role = data?.user?.role_id || 'TENANT'
      nav(firstAllowedPath(role), { replace: true })
    } catch (e) {
      const msg = e?.error || e?.message || 'Registracija nepavyko'
      setErr(msg)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-md object-contain" />
            <Link to="/" className="text-xl font-semibold text-primary" style={{ color: "rgb(247, 68, 78)"}}>Butų nuomos paslaugos</Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4" style={{ backgroundColor: "rgb(173,216,230)"}}>
        <form onSubmit={submit} className="bg-white w-full max-w-md border rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Registracija</h2>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">Vardas</span>
            <input
              className={`mt-1 w-full border rounded-lg p-2 ${fieldErrors.name ? 'border-red-500' : ''}`}
              type="text"
              placeholder="Vardenis Pavardenis"
              value={name}
              onChange={e=>setName(e.target.value)}
              autoFocus
            />
            {fieldErrors.name && <div className="text-red-600 text-xs mt-1">{fieldErrors.name}</div>}
          </label>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">El. paštas</span>
            <input
              className={`mt-1 w-full border rounded-lg p-2 ${fieldErrors.email ? 'border-red-500' : ''}`}
              type="email"
              placeholder="vartotojas@example.com"
              value={email}
              onChange={e=>setEmail(e.target.value)}
            />
            {fieldErrors.email && <div className="text-red-600 text-xs mt-1">{fieldErrors.email}</div>}
          </label>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">Telefono numeris</span>
            <input
              className={`mt-1 w-full border rounded-lg p-2 ${fieldErrors.phone ? 'border-red-500' : ''}`}
              type="tel"
              placeholder="+370 6xx xxxxx"
              value={phone}
              onChange={e=>setPhone(e.target.value)}
            />
            {fieldErrors.phone && <div className="text-red-600 text-xs mt-1">{fieldErrors.phone}</div>}
          </label>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">Slaptažodis</span>
            <input
              className={`mt-1 w-full border rounded-lg p-2 ${fieldErrors.password ? 'border-red-500' : ''}`}
              type="password"
              placeholder="********"
              value={password}
              onChange={e=>setPassword(e.target.value)}
            />
            {fieldErrors.password && <div className="text-red-600 text-xs mt-1">{fieldErrors.password}</div>}
          </label>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">Pakartokite slaptažodį</span>
            <input
              className={`mt-1 w-full border rounded-lg p-2 ${fieldErrors.confirmPassword ? 'border-red-500' : ''}`}
              type="password"
              placeholder="********"
              value={confirmPassword}
              onChange={e=>setConfirmPassword(e.target.value)}
            />
            {fieldErrors.confirmPassword && <div className="text-red-600 text-xs mt-1">{fieldErrors.confirmPassword}</div>}
          </label>

          <label className="flex items-center gap-2 mb-3">
            <input
              type="checkbox"
              checked={agree}
              onChange={e=>setAgree(e.target.checked)}
            />
            <span className="text-sm text-gray-700">
              Sutinku su sistemos taisyklėmis ir privatumo politika
            </span>
          </label>
          {fieldErrors.agree && <div className="text-red-600 text-xs mb-2">{fieldErrors.agree}</div>}

          {err && <div className="text-red-600 text-sm mb-3">{err}</div>}

          <button className="w-full px-4 py-2 rounded-lg bg-primary text-white hover:brightness-110" style={{ backgroundColor: "rgb(0, 44, 62)"}}>
            Registruotis
          </button>

          <div className="text-sm text-gray-600 mt-4 text-center">
            Jau turi paskyrą?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline" style={{ color: "rgb(0, 44, 62)"}}>
              Prisijunk
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
