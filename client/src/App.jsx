import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Sidebar } from './components/Sidebar.jsx'
import { Topbar } from './components/Topbar.jsx'
import { Footer } from './components/Footer.jsx'
import ResourcePage from './pages/ResourcePage.jsx'
import Home from './pages/Home.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Landing from './pages/Landing.jsx'
import Register from './pages/Register.jsx'
import { isAuthed, getUser } from './lib/auth'

export const TASKS = [
  { key: 'users', title: 'Users', path: '/users', endpoint: '/api/v1/users' },
  { key: 'roles', title: 'Roles', path: '/roles', endpoint: '/api/v1/roles' },
  { key: 'apartments', title: 'Apartments', path: '/apartments', endpoint: '/api/v1/apartments' },
  { key: 'providers', title: 'Providers', path: '/providers', endpoint: '/api/v1/providers' },
  { key: 'expense-categories', title: 'Expense Categories', path: '/expense-categories', endpoint: '/api/v1/expense-categories' },
  { key: 'leases', title: 'Leases', path: '/leases', endpoint: '/api/v1/leases' },
  { key: 'expenses', title: 'Expenses', path: '/expenses', endpoint: '/api/v1/expenses' },
  { key: 'invoices', title: 'Invoices', path: '/invoices', endpoint: '/api/v1/invoices' },
  { key: 'invoice-items', title: 'Invoice Items', path: '/invoice-items', endpoint: '/api/v1/invoice-items' },
  { key: 'payments', title: 'Payments', path: '/payments', endpoint: '/api/v1/payments' },
  { key: 'payment-allocations', title: 'Payment Allocations', path: '/payment-allocations', endpoint: '/api/v1/payment-allocations' },
  { key: 'invoice-balance', title: 'Invoice Balance (View)', path: '/invoice-balance', endpoint: '/api/v1/invoice-balance' },
  { key: 'db-info', title: 'DB Info', path: '/db-info', endpoint: '/api/v1/db/info' },
]

const ROLES_BY_KEY = {
  users:['ADMIN'], roles:['ADMIN'], 'db-info':['ADMIN'],
  providers:['ADMIN','LANDLORD'], 'expense-categories':['ADMIN','LANDLORD'], expenses:['ADMIN','LANDLORD'], 'payment-allocations':['ADMIN','LANDLORD'],
  apartments:['ADMIN','LANDLORD','TENANT'], leases:['ADMIN','LANDLORD','TENANT'], invoices:['ADMIN','LANDLORD','TENANT'], 'invoice-items':['ADMIN','LANDLORD','TENANT'],
  payments:['ADMIN','LANDLORD','TENANT'], 'invoice-balance':['ADMIN','LANDLORD','TENANT'],
}
const allRoles = ['ADMIN','LANDLORD','TENANT']
const withRoles = TASKS.map(t => ({ ...t, roles: ROLES_BY_KEY[t.key] || allRoles }))

export default function App() {
  const location = useLocation()
  const PUBLIC = ['/', '/login', '/register']
  const isPublic = PUBLIC.includes(location.pathname)

  const authed = isAuthed()
  const role = authed ? (getUser()?.role || '') : ''
  const visibleTasks = authed ? withRoles.filter(t => t.roles.includes(role)) : []

  return (
    <div className="min-h-screen flex">
      {!isPublic && authed && <Sidebar tasks={visibleTasks} />}

      <div className="flex flex-col flex-1 bg-lightBg text-darkText">
        {!isPublic && authed && <Topbar />}

        <main className={`flex-1 ${(!isPublic && authed) ? 'p-6' : ''}`}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            {withRoles.map(t => (
              <Route
                key={t.key}
                path={t.path}
                element={
                  <ProtectedRoute>
                    {t.roles.includes(role) ? <ResourcePage task={t} role={role} /> : <Navigate to="/" replace />}
                  </ProtectedRoute>
                }
              />
            ))}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}