import React from 'react'

export default function BlendingOperations() {
    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white flex items-center">
                    <span className="mr-2">⚡</span> Blending Operations
                </h3>
                <div className="text-xs text-gray-400">Maximum 10,500 t/h capacity - Average 6-8k t/h</div>
            </div>

            <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-300">Current Blending Rate</span>
                <div className="flex items-center">
                    <span className="text-yellow-400 font-bold text-xl mr-2">7,880 t/h</span>
                    <span className="text-xs bg-gray-700 px-2 py-0.5 rounded text-gray-300">75.0%</span>
                </div>
            </div>

            <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden mb-4 relative">
                <div className="h-full bg-blue-500 absolute left-0 top-0" style={{ width: '75%' }}></div>
                {/* Target Range Marker */}
                <div className="h-full bg-green-500/30 absolute top-0" style={{ left: '57%', width: '19%' }}></div>
            </div>

            <div className="flex justify-between text-sm">
                <div>
                    <div className="text-gray-400 text-xs">Target Range</div>
                    <div className="text-gray-200">6,000 - 8,000 t/h</div>
                </div>
                <div className="text-right">
                    <div className="text-gray-400 text-xs">Performance</div>
                    <div className="text-green-400">Optimal</div>
                </div>
            </div>
        </div>
    )
}
