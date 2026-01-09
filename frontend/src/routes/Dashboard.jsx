import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import CapacitySummary from '../components/dashboard/CapacitySummary'
import ImportOperations from '../components/dashboard/ImportOperations'
import BlendingOperations from '../components/dashboard/BlendingOperations'
import ExportOperations from '../components/dashboard/ExportOperations'
import { getSensors, getAnalytics } from '../services/api'

export default function Dashboard() {
  const [sensors, setSensors] = useState([])
  const [analytics, setAnalytics] = useState({})

  useEffect(() => {
    async function load() {
      try {
        const s = await getSensors()
        setSensors(s)
        const a = await getAnalytics()
        setAnalytics(a)
      } catch (e) {
        console.error("Failed to load data", e)
      }
    }
    load()
  }, [])

  return (
    <div className="flex bg-gray-900 min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />

        <div className="mt-6">
          <CapacitySummary />
          <ImportOperations />
          <BlendingOperations />
          <ExportOperations />
        </div>
      </div>
    </div>
  )
}
