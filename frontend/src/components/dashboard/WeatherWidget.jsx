import React from 'react'

export default function WeatherWidget() {
    return (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-medium text-white mb-1 flex items-center">
                <span className="mr-2">☁️</span> Current Weather - Lumut, Perak
            </h3>
            <div className="text-sm text-gray-400 mb-6">Real-time weather conditions for Vale Malaysia operations</div>

            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="flex items-center">
                    <div className="text-4xl mr-3">☁️</div>
                    <div>
                        <div className="text-3xl font-bold text-white">28°C</div>
                        <div className="text-sm text-gray-400">Thunderstorm</div>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="text-2xl mr-3 text-blue-400">🍃</div>
                    <div>
                        <div className="text-xl font-bold text-white">17.1 km/h</div>
                        <div className="text-xs text-gray-400">NNW Wind</div>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="text-2xl mr-3 text-blue-500">💧</div>
                    <div>
                        <div className="text-xl font-bold text-white">83%</div>
                        <div className="text-xs text-gray-400">Humidity</div>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className="text-2xl mr-3 text-gray-400">👁️</div>
                    <div>
                        <div className="text-xl font-bold text-white">0%</div>
                        <div className="text-xs text-gray-400">Rain Chance</div>
                    </div>
                </div>
            </div>

            <div>
                <h4 className="text-lg font-medium text-white mb-1">5-Day Forecast</h4>
                <div className="text-sm text-gray-400 mb-4">Extended weather outlook for operational planning</div>

                <div className="grid grid-cols-5 gap-2 text-center">
                    {['Tue, Nov 4', 'Wed, Nov 5', 'Thu, Nov 6', 'Fri, Nov 7', 'Sat, Nov 8'].map((day, i) => (
                        <div key={i} className="flex flex-col items-center p-2 rounded hover:bg-gray-700/50 transition">
                            <div className="text-xs text-gray-300 font-medium mb-2">{day}</div>
                            <div className="text-2xl mb-2">{i === 3 ? '🌧️' : '☁️'}</div>
                            <div className="text-lg font-bold text-white">29°</div>
                            <div className="text-xs text-gray-400">28°</div>
                            {i === 3 && <div className="mt-1 text-xs bg-blue-900 text-blue-200 px-1.5 py-0.5 rounded-full">15% rain</div>}
                            {(i === 0 || i === 4) && <div className="mt-1 text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded-full">70% rain</div>}
                            {i === 1 && <div className="mt-1 text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded-full">43% rain</div>}
                            {i === 2 && <div className="mt-1 text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded-full">5% rain</div>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
