import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './routes/Dashboard'
import AiAssistant from './routes/AiAssistant'
import SystemStatus from './routes/SystemStatus'
import Port from './routes/Port'
import Yard from './routes/Yard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ai" element={<AiAssistant />} />
        <Route path="/system" element={<SystemStatus />} />
        <Route path="/port" element={<Port />} />
        <Route path="/yard" element={<Yard />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}
