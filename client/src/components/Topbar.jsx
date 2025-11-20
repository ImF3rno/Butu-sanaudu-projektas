import React from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAuth, getUser } from '../lib/auth'

export function Topbar() {
  const navigate = useNavigate()
  const user = getUser() || {}

  return (
    <div className="bg-primary text-white px-4 py-3 flex items-center justify-between shadow" style={{ backgroundColor: "rgb(0, 44, 62)"}}>
      <div className="font-semibold">Butų nuomos paslaugos</div>

      <div className="flex items-center gap-3">
        {(user?.name || user?.role) && (
          <span className="text-sm opacity-90">
            {user?.name ? `${user.name} · ` : ''}{user?.role}
          </span>
        )}

        <button
          onClick={() => { clearAuth(); navigate('/', { replace: true }); }}
          className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-sm"
          title="Atsijungti"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
