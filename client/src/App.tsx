import React from 'react'
import { useEffect, useState } from 'react'

export default function App() {
  const [health, setHealth] = useState<string>('loading')

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((j) => setHealth(JSON.stringify(j)))
      .catch(() => setHealth('unreachable'))
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>OpsFusion Client (TypeScript)</h1>
      <p>Backend health: <code>{health}</code></p>
      <div>
        <p>Available pages:</p>
        <ul>
          <li>Dashboard</li>
          <li>Alarms</li>
          <li>Analytics</li>
          <li>Forecasting</li>
          <li>Vessel Tracking</li>
        </ul>
      </div>
    </div>
  )
}
