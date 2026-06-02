import React from 'react';
import { useWeatherData } from './hooks/useWeatherData'; // Adjust path as needed

const DeviceDashboard = () => {
  // 1. Consume our custom hook
  const { activeTab, setActiveTab, isLoading, tableData, liveMetrics } = useWeatherData();

  // 2. Handle Loading State Professionally
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="text-slate-500 font-semibold animate-pulse flex flex-col items-center gap-2">
           <span className="text-3xl">📡</span>
           Connecting to WEHLO Sensors...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-sm text-slate-800">
      {/* Top Header Bar */}
      <div className="bg-slate-900 text-white px-4 py-3 flex justify-between items-center shadow-sm">
        <span className="font-semibold text-lg tracking-wide">OmniWatch Enterprise</span>
        <button className="text-slate-400 hover:text-white transition">✖</button>
      </div>

      <div className="p-4 md:p-6 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* LEFT COLUMN: Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Top Hero Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs border border-blue-100">
                WEHLO
              </div>
              <h1 className="text-3xl font-bold text-slate-900">WEHLO Makati</h1>
            </div>

            <p className="text-xs text-slate-500 mb-6 uppercase tracking-wider">
              NATIONAL CAPITAL REGION (NCR) / CITY OF MAKATI / San Lorenzo
            </p>

            <div className="mb-4">
              <p className="font-bold text-slate-900">{liveMetrics.lastUpdated}</p>
              <p className="text-xs text-slate-500">Latest sensor snapshot & computed advisories</p>
            </div>

            <div className="flex gap-4 items-center mb-4 lg:mb-0">
              <button className="bg-white text-slate-700 border border-slate-300 px-4 py-2 rounded shadow-sm font-semibold flex items-center gap-2 hover:bg-slate-50 transition">
                <span>📋</span> COPY COORDINATES
              </button>
              <span className="text-slate-600 font-medium">📍 14.5569069, 121.0153027</span>
            </div>

            {/* FORECAST CONTAINER */}
            <div className="lg:absolute lg:bottom-6 lg:right-6 mt-6 lg:mt-0">
              <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-wide text-center lg:text-left">
                Weekly Forecast
              </p>
              <div className="flex gap-4 bg-white/95 p-3 rounded-xl backdrop-blur-md border border-slate-200 shadow-md">
                <div className="flex flex-col items-center justify-center px-3">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Mon</span>
                  <span className="text-sm text-slate-900 font-bold">72°</span>
                </div>
                <div className="flex flex-col items-center justify-center px-3 border-l border-slate-200">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Tue</span>
                  <span className="text-sm text-slate-900 font-bold">74°</span>
                </div>
                <div className="flex flex-col items-center justify-center px-3 border-l border-slate-200">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Wed</span>
                  <span className="text-sm text-slate-900 font-bold">70°</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Tabs and Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-4">
              {['DATA', 'ANALYTICS', 'SMS'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-semibold text-sm transition-colors ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Data Table */}
            {activeTab === 'DATA' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-2 font-semibold">DATE & TIME</th>
                      <th className="py-3 px-2 font-semibold">Temp (°C)</th>
                      <th className="py-3 px-2 font-semibold">Humidity (%)</th>
                      <th className="py-3 px-2 font-semibold">Pressure (hPa)</th>
                      <th className="py-3 px-2 font-semibold">Rain (mm)</th>
                      <th className="py-3 px-2 font-semibold">Wind (kPH)</th>
                      <th className="py-3 px-2 font-semibold">Heat Index</th>
                      <th className="py-3 px-2 font-semibold">Battery (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row) => (
                      <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50 text-slate-700 transition-colors">
                        <td className="py-3 px-2 whitespace-nowrap font-medium text-slate-900">{row.date}</td>
                        <td className="py-3 px-2">{row.temp}</td>
                        <td className="py-3 px-2">{row.humidity}</td>
                        <td className="py-3 px-2">{row.pressure}</td>
                        <td className="py-3 px-2">{row.rain}</td>
                        <td className="py-3 px-2">{row.wind}</td>
                        <td className="py-3 px-2">{row.heat}</td>
                        <td className="py-3 px-2">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">{row.battery}%</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Live Metrics */}
        <div className="w-full lg:w-[340px] bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden shrink-0">
          <div className="bg-slate-900 text-white p-4">
            <h2 className="font-bold text-lg tracking-wide">Live Sensor Feed</h2>
            <p className="text-xs text-slate-400 mt-1">Synced: {liveMetrics.lastUpdated}</p>
          </div>

          <div className="p-0 divide-y divide-slate-100">
            {[
              { icon: '🌡️', title: 'AIR TEMPERATURE', val: `${liveMetrics.temp} °C`, status: 'Hot' },
              { icon: '💧', title: 'AIR HUMIDITY', val: `${liveMetrics.humidity} %`, status: 'Humid' },
              { icon: '⬇️', title: 'AIR PRESSURE', val: `${liveMetrics.pressure} hPa`, status: 'Normal' },
              { icon: '🌧️', title: 'RAIN GAUGE', val: `${liveMetrics.rain} mm`, status: 'Dry' },
              { icon: '🍃', title: 'WIND SPEED', val: `${liveMetrics.wind} kPH`, status: 'Light' },
              { icon: '⚠️', title: 'HEAT INDEX', val: `${liveMetrics.heat} °C`, status: 'Danger' },
            ].map((metric, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 hover:bg-slate-50 transition">
                <div className="text-2xl mt-1">{metric.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-slate-500 text-xs tracking-wider">{metric.title}</span>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{metric.val}</div>
                      <div className={`text-xs font-semibold ${metric.status === 'Danger' ? 'text-red-500' : 'text-slate-400'}`}>
                        {metric.status}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceDashboard;