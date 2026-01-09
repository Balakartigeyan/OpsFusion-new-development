import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { MACHINES } from '../config/equipmentConfig'
import { getSensors } from '../services/api'

function MachineDetailCard({ machine, sensorData }) {
    const latestData = sensorData.find(s => s.machine_id === machine.id)
    const temp = latestData?.value || 0
    const efficiency = Math.round(Math.random() * 20 + 75)
    const status = efficiency > 85 ? 'OPTIMAL' : efficiency > 65 ? 'WARNING' : 'CRITICAL'
    const statusColor = status === 'OPTIMAL' ? 'bg-green-500/20 text-green-400 border-green-500/50' :
        status === 'WARNING' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' :
            'bg-red-500/20 text-red-400 border-red-500/50'

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-white">{machine.id}</h3>
                    <p className="text-sm text-gray-400">{machine.name}</p>
                </div>
                <span className={`px-3 py-1 rounded text-xs border ${statusColor}`}>
                    {status}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <div className="text-xs text-gray-500 mb-1">Type</div>
                    <div className="text-sm text-white capitalize">{machine.type.replace('_', ' ')}</div>
                </div>
                <div>
                    <div className="text-xs text-gray-500 mb-1">Location</div>
                    <div className="text-sm text-white">{machine.location}</div>
                </div>
                {machine.capacity && (
                    <div>
                        <div className="text-xs text-gray-500 mb-1">Capacity</div>
                        <div className="text-sm text-white">{machine.capacity} t/h</div>
                    </div>
                )}
                <div>
                    <div className="text-xs text-gray-500 mb-1">Temperature</div>
                    <div className="text-sm text-white">{temp.toFixed(1)}°C</div>
                </div>
            </div>

            <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-gray-400">Efficiency</span>
                    <span className="text-sm font-bold text-blue-400">{efficiency}%</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div
                        className={`h-full ${status === 'OPTIMAL' ? 'bg-green-500' : status === 'WARNING' ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${efficiency}%` }}
                    ></div>
                </div>
            </div>
        </div>
    )
}

export default function Yard() {
    const [sensors, setSensors] = useState([])
    const yardMachines = MACHINES.filter(m => m.location === 'Yard')

    useEffect(() => {
        async function load() {
            try {
                const data = await getSensors()
                setSensors(data)
            } catch (e) {
                console.error("Failed to load sensors", e)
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
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-2">Yard Operations</h1>
                        <p className="text-gray-400 text-sm pl-3">Stackers and reclaimers at the stockyard facility</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {yardMachines.map(machine => (
                            <MachineDetailCard key={machine.id} machine={machine} sensorData={sensors} />
                        ))}
                    </div>

                    <div className="mt-8 bg-gray-800 border border-gray-700 rounded-lg p-6">
                        <h3 className="text-lg font-medium mb-4 flex items-center">
                            <span className="mr-2">📋</span> Yard Equipment Overview
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-sm font-medium text-gray-400 mb-3">Stacker Reclaimers</h4>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                        <span className="text-gray-300">ER01, ER02, ER04 - Dual operation (4,000 t/h each)</span>
                                    </li>
                                    <li className="flex items-center text-gray-400 text-xs ml-4">
                                        Can stack incoming material OR reclaim from stockpiles
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-400 mb-3">Dedicated Equipment</h4>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                        <span className="text-gray-300">RC05 - Reclaimer only (4,000 t/h)</span>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                                        <span className="text-gray-300">EP03 - Stacker only (4,000 t/h)</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
