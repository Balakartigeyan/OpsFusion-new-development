import React from 'react'
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const MOCK_EXPORT_TREND = Array.from({ length: 10 }, (_, i) => ({
    time: `0${i + 7}:17`,
    rate: 4000 + Math.random() * 2000
}))

export default function ExportOperations() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Chart Section */}
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h3 className="text-sm font-medium text-white mb-4">Export Rate Trend (CN01)</h3>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer>
                        <LineChart data={MOCK_EXPORT_TREND}>
                            <XAxis dataKey="time" stroke="#4b5563" fontSize={10} />
                            <YAxis stroke="#4b5563" fontSize={10} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', fontSize: '12px' }}
                            />
                            <Line type="monotone" dataKey="rate" stroke="#fbbf24" strokeWidth={2} dot={{ r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="text-blue-400">DN10 (MT/h)</span>
                    <span className="text-green-400">DN11 (MT/h)</span>
                    <span className="text-yellow-400">DN12 (MT/h)</span>
                    <span className="text-red-400">TR11 (MT/h)</span>
                </div>
            </div>

            {/* Status Section */}
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-medium text-white flex items-center">
                            <span className="mr-2">🚛</span> Export Operations (Ship Loader CN01)
                        </h3>
                        <div className="text-xs text-gray-400">Maximum 8,000 t/h capacity - Average 5-6 t/h</div>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Current Export Rate</span>
                    <div className="flex items-center">
                        <span className="text-green-400 font-bold text-xl mr-2">5,206 t/h</span>
                        <span className="text-xs bg-gray-700 px-2 py-0.5 rounded text-gray-300">65.1%</span>
                    </div>
                </div>

                <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden mb-6">
                    <div className="h-full bg-blue-500" style={{ width: '65.1%' }}></div>
                </div>

                <div className="flex justify-between text-sm border-t border-gray-700 pt-4">
                    <div>
                        <div className="text-gray-400 text-xs">CN01 Status</div>
                        <div className="text-green-400">Operational</div>
                    </div>
                    <div className="text-right">
                        <div className="text-gray-400 text-xs">Target Range</div>
                        <div className="text-gray-200">5,000 - 6,000 t/h</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
