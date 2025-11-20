import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../lib/api'
import { setAuth, isAuthed } from '../lib/auth'
import { TASKS } from '../App.jsx'

const ROLES_BY_KEY = {
  users:['ADMIN'], roles:['ADMIN'], 'db-info':['ADMIN'],
  providers:['ADMIN','LANDLORD'], 'expense-categories':['ADMIN','LANDLORD'], expenses:['ADMIN','LANDLORD'], 'payment-allocations':['ADMIN','LANDLORD'],
  apartments:['ADMIN','LANDLORD','TENANT'], leases:['ADMIN','LANDLORD','TENANT'], invoices:['ADMIN','LANDLORD','TENANT'], 'invoice-items':['ADMIN','LANDLORD','TENANT'],
  payments:['ADMIN','LANDLORD','TENANT'], 'invoice-balance':['ADMIN','LANDLORD','TENANT'],
}
const ALL_ROLES = ['ADMIN','LANDLORD','TENANT']
const firstAllowedPath = (role) => (TASKS.find(t => (ROLES_BY_KEY[t.key]||ALL_ROLES).includes(role))?.path || '/')

export default function Login() {
  const nav = useNavigate()
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [err, setErr] = React.useState('')

  React.useEffect(() => { if (isAuthed()) nav('/', { replace:true }) }, [nav])

  const submit = async (e) => {
    e.preventDefault(); setErr('')
    try {
      const data = await api.post('/auth/login', { email, password })
      setAuth(data)
      nav(firstAllowedPath(data?.user?.role), { replace:true })
    } catch {
      setErr('Neteisingi prisijungimo duomenys')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-md object-contain" />
            <Link to="/" className="text-xl font-semibold" style={{ color: "rgb(247, 68, 78)"}}>Butų nuomos paslaugos</Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4" style={{ backgroundColor: "rgb(173,216,230)"}}>
        <form onSubmit={submit} className="bg-white w-full max-w-sm border rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Prisijungimas</h2>
          <label className="block mb-3">
            <span className="text-sm text-gray-600">El. paštas</span>
            <input className="mt-1 w-full border rounded-lg p-2" type="email" placeholder="admin@example.com"
                   value={email} onChange={e=>setEmail(e.target.value)} required autoFocus />
          </label>
          <label className="block mb-4">
            <span className="text-sm text-gray-600">Slaptažodis</span>
            <input className="mt-1 w-full border rounded-lg p-2" type="password" placeholder="********"
                   value={password} onChange={e=>setPassword(e.target.value)} required />
          </label>
          {err && <div className="text-red-600 text-sm mb-3">{err}</div>}
          <button className="w-full px-4 py-2 rounded-lg bg-primary text-white hover:brightness-110" style={{ backgroundColor: "rgb(0, 44, 62)"}}>Prisijungti</button>
        </form>
      </div>
    </div>
  )
}
