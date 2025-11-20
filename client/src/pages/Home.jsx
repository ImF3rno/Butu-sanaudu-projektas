import React from 'react'
import { Link } from 'react-router-dom'
import { TASKS } from '../App.jsx'

export default function Home(){
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Welcome 👋</h1>
      <p className="text-gray-500 mb-6">Choose a section below.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TASKS.map(t => (
          <Link to={t.path} key={t.key} className="rounded-2xl border border-gray-300 p-4 hover:shadow-md bg-white">
            <div className="text-lg font-medium">{t.title}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
