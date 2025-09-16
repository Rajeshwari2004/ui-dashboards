import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const linkClass = ({ isActive }) => isActive ? 'block px-4 py-2 rounded-md bg-slate-200 font-medium' : 'block px-4 py-2 rounded-md hover:bg-slate-100'
  return (
    <div className="w-64 p-4 bg-white shadow-sm h-full">
      <h2 className="text-xl font-semibold mb-4">UI Dashboards</h2>
      <nav className="space-y-1">
        <NavLink to="/" className={linkClass} end>Cards 1</NavLink>
        <NavLink to="/cards2" className={linkClass}>Cards 2</NavLink>
        <NavLink to="/charts" className={linkClass}>Charts</NavLink>
        <NavLink to="/people" className={linkClass}>People</NavLink>
      </nav>
    </div>
  )
}
