import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import logo from '../../public/logo.png'

export function Sidebar({ tasks }) {
  const navigate = useNavigate()

  return (
    <aside className="bg-white border-r border-gray-200 p-4 min-h-screen w-[260px] flex flex-col items-center">
      <div
        onClick={() => navigate('/')}
        className="flex flex-col items-center mb-8 cursor-pointer select-none hover:opacity-80 transition"
      >
        <img
          src="/logo.png"
          alt="Logo"
          className="w-20 h-20 rounded-xl shadow-md object-contain mb-2"
        />
        <div className="text-2xl font-bold text-primary text-center" style={{ color: "rgb(247, 68, 78)"}}>Butu nuomos paslaugos</div>
      </div>
      <nav className="w-full space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block px-3 py-2 rounded-lg ${
              isActive
                ? 'bg-primary text-white font-semibold'
                : 'text-gray-700 hover:bg-blue-50 hover:text-primary'
            }`
          }
        >
          Landing page
        </NavLink>

        {tasks.map((t) => (
          <NavLink
          key={t.key}
          to={t.path}
          className={({ isActive }) =>
            `block px-3 py-2 rounded-lg ${
              isActive
                ? 'text-white font-semibold'
                : 'text-gray-700 hover:bg-blue-50 hover:text-primary'
            }`
          }
          style={({ isActive }) =>
            isActive
              ? { backgroundColor: "rgb(0, 44, 62)" }
              : {}
          }
          >
          {t.title}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}