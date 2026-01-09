import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 border-r border-gray-700 p-4 min-h-screen flex flex-col">
      <div className="flex items-center mb-8 px-2">
        <div className="w-8 h-8 bg-blue-600 rounded mr-3 flex items-center justify-center font-bold text-white">V</div>
        <div className="font-bold text-xl tracking-tight text-white">OpsFusion</div>
      </div>

      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Main</div>
      <ul className="space-y-1 mb-6">
        <li>
          <Link to="/" className="flex items-center px-2 py-2 text-gray-300 hover:bg-gray-700 rounded transition">
            <span className="mr-3">📊</span> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/ai" className="flex items-center px-2 py-2 text-gray-300 hover:bg-gray-700 rounded transition">
            <span className="mr-3">🤖</span> AI Assistant
          </Link>
        </li>
        <li>
          <Link to="/system" className="flex items-center px-2 py-2 text-gray-300 hover:bg-gray-700 rounded transition">
            <span className="mr-3">⚡</span> System Status
          </Link>
        </li>
      </ul>

      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Operations</div>
      <ul className="space-y-1">
        <li>
          <Link to="/port" className="flex items-center px-2 py-2 text-gray-300 hover:bg-gray-700 rounded transition">
            <span className="mr-3">🚢</span> Port
          </Link>
        </li>
        <li>
          <Link to="/yard" className="flex items-center px-2 py-2 text-gray-300 hover:bg-gray-700 rounded transition">
            <span className="mr-3">🏗️</span> Yard
          </Link>
        </li>
      </ul>
    </aside>
  )
}
