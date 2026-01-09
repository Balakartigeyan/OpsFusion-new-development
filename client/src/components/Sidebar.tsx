import React from 'react'

export default function Sidebar() {
  return (
    <aside style={{ width: 240, borderRight: '1px solid #eee', padding: 12 }}>
      <nav>
        <ul>
          <li>Dashboard</li>
          <li>Alarms</li>
          <li>Analytics</li>
          <li>Forecasting</li>
        </ul>
      </nav>
    </aside>
  )
}
