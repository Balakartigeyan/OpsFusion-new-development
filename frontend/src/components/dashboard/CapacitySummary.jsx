import React from 'react'
import { OPERATIONS } from '../../config/equipmentConfig'

export default function CapacitySummary({ data }) {
    // Mock data if not provided
    const importRate = data?.importRate || 5165
    const blendingRate = data?.blendingRate || 6247
    const exportRate = data?.exportRate || 5206

    return (
        <div className="mb-6">
            <h3 className="text-lg font-medium text-white mb-3 flex items-center">
                <span className="mr-2">📈</span> Capacity Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Import Card */}
                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="text-3xl font-bold text-blue-400 mb-1">{importRate.toLocaleString()}</div>
                        <div className="text-sm text-gray-400">Import (t/h)</div>
                        <div className="text-xs text-blue-500 mt-1">3 DN Units Active</div>
                    </div>
                    <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>
                </div>

                {/* Blending Card */}
                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="text-3xl font-bold text-green-400 mb-1">{blendingRate.toLocaleString()}</div>
                        <div className="text-sm text-gray-400">Blending (t/h)</div>
                        <div className="text-xs text-green-500 mt-1">Optimal Range</div>
                    </div>
                    <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-green-900/20 to-transparent pointer-events-none"></div>
                </div>

                {/* Export Card */}
                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="text-3xl font-bold text-yellow-400 mb-1">{exportRate.toLocaleString()}</div>
                        <div className="text-sm text-gray-400">Export (t/h)</div>
                        <div className="text-xs text-yellow-500 mt-1">CN01 Active</div>
                    </div>
                    <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-yellow-900/20 to-transparent pointer-events-none"></div>
                </div>
            </div>
        </div>
    )
}
