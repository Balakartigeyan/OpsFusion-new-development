import React from 'react'

export default function PLCStatus() {
    return (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
            <h3 className="text-lg font-medium text-white mb-1 flex items-center">
                <span className="mr-2">⚡</span> PLC DOC 800 Connection Status
            </h3>
            <div className="text-sm text-gray-400 mb-6">Real-time connection status to SCADA PLC systems</div>

            <div className="flex gap-4 mb-6 items-end">
                <div className="flex-1">
                    <label className="block text-xs text-gray-400 mb-1">PLC Host</label>
                    <input type="text" value="192.168.1.100" readOnly className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-gray-300 text-sm" />
                </div>
                <div className="w-24">
                    <label className="block text-xs text-gray-400 mb-1">Port</label>
                    <input type="text" value="502" readOnly className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-2 text-gray-300 text-sm" />
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium transition flex items-center">
                    <span className="mr-2">🔗</span> Connect
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="pb-2 text-gray-400 font-medium">Connection ID</th>
                            <th className="pb-2 text-gray-400 font-medium">Host:Port</th>
                            <th className="pb-2 text-gray-400 font-medium">Status</th>
                            <th className="pb-2 text-gray-400 font-medium">Last Update</th>
                            <th className="pb-2 text-gray-400 font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">800xa_main</td>
                            <td className="py-3 text-gray-300">192.168.1.200:4840</td>
                            <td className="py-3">
                                <span className="bg-red-900/50 text-red-400 border border-red-800 px-2 py-0.5 rounded text-xs flex items-center w-fit">
                                    <span className="mr-1">🚫</span> Disconnected
                                </span>
                            </td>
                            <td className="py-3 text-gray-300">10:19:53 am</td>
                            <td className="py-3">
                                <button className="text-gray-400 hover:text-white mr-2">🔄</button>
                                <button className="text-gray-400 hover:text-white">🗑️</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
