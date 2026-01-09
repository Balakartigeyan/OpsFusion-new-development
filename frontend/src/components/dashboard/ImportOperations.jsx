import React from 'react'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'

const MOCK_TREND = Array.from({ length: 20 }, (_, i) => ({
    time: i,
    dn10: 1000 + Math.random() * 500,
    dn11: 1200 + Math.random() * 600,
    dn12: 1100 + Math.random() * 400,
    tr11: 1500 + Math.random() * 500
}))

function StatusCard({ name, title, current, target, efficiency, status }) {
    const statusColor = status === 'OPTIMAL' ? 'text-green-500' : status === 'WARNING' ? 'text-yellow-500' : 'text-red-500'
    const barColor = status === 'OPTIMAL' ? 'bg-green-500' : status === 'WARNING' ? 'bg-yellow-500' : 'bg-red-500'

    return (
        <div className="bg-gray-800 p-3 rounded border border-gray-700 flex flex-col">
            <div className="flex justify-between items-start mb-2">
                <div className="font-bold text-white">{name}</div>
                <div className={`text-xs px-2 py-0.5 rounded bg-gray-900 ${statusColor} border border-gray-600`}>{status}</div>
            </div>
            <div className="text-xs text-gray-400 mb-2">{title}</div>

            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                <div>
                    <span className="text-gray-500">Current</span>
                    <div className="text-blue-400 font-mono">{current}</div>
                    <div className="text-gray-600">Rate: MT/h</div>
                </div>
                <div>
                    <span className="text-gray-500">Target</span>
                    <div className="text-gray-300 font-mono">{target}</div>
                    <div className="text-gray-600">Rate: MT/h</div>
                </div>
            </div>

            <div className="mt-auto">
                <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Efficiency:</span>
                    <span className={statusColor}>{efficiency}%</span>
                </div>
                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full ${barColor}`} style={{ width: `${efficiency}%` }}></div>
                </div>
            </div>
        </div>
    )
}

export default function ImportOperations() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Cards Section */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium text-white flex items-center">
                        <span className="mr-2">🚢</span> Import Operations (Ship Unloaders)
                    </h3>
                    <div className="text-xs text-gray-400">DN10, DN11, DN12 - Max 3,500 t/h each</div>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-4">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 text-sm">Current Import Rate</span>
                        <div className="flex items-center">
                            <span className="text-green-400 font-bold text-lg mr-2">4,465 t/h</span>
                            <span className="text-xs bg-gray-700 px-1 rounded text-gray-300">42.5%</span>
                        </div>
                    </div>
                    <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden mb-4">
                        <div className="h-full bg-blue-500" style={{ width: '42.5%' }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                        <div className="text-center">
                            <div className="text-white">DN10</div>
                            <div>1,562 t/h</div>
                        </div>
                        <div className="text-center">
                            <div className="text-white">DN11</div>
                            <div>1,473 t/h</div>
                        </div>
                        <div className="text-center">
                            <div className="text-white">DN12</div>
                            <div>1,428 t/h</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <StatusCard name="DN10" title="Ship Unloader" current={1144} target={1500} efficiency={76} status="WARNING" />
                    <StatusCard name="DN11" title="Ship Unloader" current={1436} target={1500} efficiency={96} status="OPTIMAL" />
                    <StatusCard name="DN12" title="Ship Unloader" current={1270} target={1500} efficiency={85} status="WARNING" />
                    <StatusCard name="TR11" title="Import Conveyor" current={1860} target={2000} efficiency={93} status="OPTIMAL" />
                </div>
            </div>

            {/* Chart Section */}
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col">
                <h3 className="text-sm font-medium text-white mb-4">Import Rate Trends - All Equipment</h3>
                <div className="flex-1 min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={MOCK_TREND}>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', fontSize: '12px' }}
                                itemStyle={{ padding: 0 }}
                            />
                            <Line type="monotone" dataKey="dn10" stroke="#fbbf24" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="dn11" stroke="#34d399" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="dn12" stroke="#60a5fa" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="tr11" stroke="#f87171" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
