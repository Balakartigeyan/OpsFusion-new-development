import React from 'react'

export default function MachineCard({title, status}){
  const bg = status==='online'? 'bg-green-600' : status==='maintenance'? 'bg-yellow-600' : 'bg-red-600'
  return (
    <div className="p-4 rounded bg-gray-800">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-300">{title}</div>
          <div className="text-xs text-gray-400">Status</div>
        </div>
        <div className={`${bg} text-white px-3 py-1 rounded-full text-xs`}>{status}</div>
      </div>
    </div>
  )
}
