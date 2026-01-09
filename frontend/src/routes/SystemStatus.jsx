import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import WeatherWidget from '../components/dashboard/WeatherWidget'
import PLCStatus from '../components/dashboard/PLCStatus'

export default function SystemStatus() {
    return (
        <div className="flex bg-gray-900 min-h-screen text-white">
            <Sidebar />
            <div className="flex-1 p-6 overflow-auto">
                <Navbar />

                <div className="mt-6 mb-6">
                    <h2 className="text-xl font-bold border-l-4 border-blue-500 pl-3">System Infrastructure & Environment</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <div className="mb-4">
                            <button className="text-sm bg-gray-800 px-3 py-1.5 rounded border border-gray-600 hover:bg-gray-700">🏠 Back to Dashboard</button>
                        </div>
                        <PLCStatus />

                        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                            <h3 className="text-lg font-medium text-white mb-1 flex items-center">
                                <span className="mr-2">⚠️</span> Equipment Alarm Counts
                            </h3>
                            <div className="text-sm text-gray-400 mb-4">Real-time alarm counts by equipment from PLC system</div>

                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-gray-700 text-gray-400">
                                        <th className="pb-2 font-medium">Equipment</th>
                                        <th className="pb-2 font-medium text-red-500">Critical</th>
                                        <th className="pb-2 font-medium text-yellow-500">Warning</th>
                                        <th className="pb-2 font-medium text-blue-400">Advisory</th>
                                        <th className="pb-2 font-medium">Info</th>
                                        <th className="pb-2 font-medium">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Mock Data */}
                                    {[
                                        { name: 'CN01', c: 0, w: 2, a: 5, i: 12, t: 19 },
                                        { name: 'DN10', c: 1, w: 0, a: 3, i: 8, t: 12 },
                                    ].map((row, i) => (
                                        <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/20">
                                            <td className="py-2 font-medium">{row.name}</td>
                                            <td className="py-2 text-red-400">{row.c}</td>
                                            <td className="py-2 text-yellow-400">{row.w}</td>
                                            <td className="py-2 text-blue-400">{row.a}</td>
                                            <td className="py-2 text-gray-400">{row.i}</td>
                                            <td className="py-2 font-bold">{row.t}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <div className="mb-4 flex justify-end">
                            <button className="text-sm bg-gray-800 px-3 py-1.5 rounded border border-gray-600 hover:bg-gray-700">🏠 Back to Dashboard</button>
                        </div>
                        <WeatherWidget />
                    </div>
                </div>
            </div>
        </div>
    )
}
