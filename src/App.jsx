import React, { useState } from 'react';

const DeviceDashboard = () => {
  // react Hook to manage the active tab state
  const [activeTab, setActiveTab] = useState('DATA');

  // mock data for the table to match the image
  const tableData = Array(7).fill({
    date: 'May 11, 2026 - 1:03 pm',
    temp: 34,
    humidity: 62.8,
    pressure: 100.6,
    rain: 0,
    wind: 2.88,
    heat: 43.38,
    battery: 100
  });

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm text-gray-800">
      {/* Top Header Bar */}
      <div className="bg-[#3B82F6] text-white px-4 py-2 flex justify-between items-center shadow-md">
        <span className="font-semibold text-lg">Device Dashboard</span>
        <button className="text-white hover:text-gray-200">✖</button>
      </div>

      <div className="p-4 md:p-6 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* LEFT COLUMN: Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Top Hero Card (WEHLO Makati) */}
          <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-6 shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs border border-blue-200">
                WEHLO
              </div>
              <h1 className="text-3xl font-bold text-gray-800">WEHLO Makati</h1>
            </div>
            
            <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider">
              NATIONAL CAPITAL REGION (NCR) / NCR, FOURTH DISTRICT / CITY OF MAKATI / San Lorenzo
            </p>

            <div className="mb-4">
              <p className="font-bold text-gray-800">May 11, 2026 - 1:03 pm</p>
              <p className="text-xs text-gray-400">Latest sensor snapshot & computed advisories</p>
            </div>

            <div className="flex gap-4 items-center mb-4 lg:mb-0">
              <button className="bg-blue-50 text-blue-600 border border-blue-200 px-4 py-2 rounded shadow-sm font-semibold flex items-center gap-2 hover:bg-blue-100 transition">
                <span>📋</span> COPY COORDINATES
              </button>
              <span className="text-gray-600 font-medium">📍 14.5569069, 121.0153027</span>
            </div>

            {/* FORECAST CONTAINER */}
            <div className="lg:absolute lg:bottom-6 lg:right-6 mt-6 lg:mt-0">
              <p className="text-xs text-gray-400 font-bold mb-2 uppercase text-center lg:text-left">Weekly Forecast</p>
              <div className="flex gap-2 bg-white/50 p-2 rounded-xl backdrop-blur-sm border border-gray-100 shadow-sm">
                
                {/* Today Card */}
                <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center min-w-[80px]">
                  <span className="text-2xl mb-1">🌧️</span>
                  <span className="text-blue-500 font-bold text-lg">0 <span className="text-xs">mm</span></span>
                  <span className="text-xs text-gray-500">No Rain</span>
                </div>

                {/* Future Days */}
                {[
                  { day: 'TUE 12', temps: '35° / 24°C', icon: '☀️' },
                  { day: 'WED 13', temps: '34° / 23°C', icon: '⛅' },
                  { day: 'THU 14', temps: '32° / 22°C', icon: '☁️' },
                  { day: 'FRI 15', temps: '29° / 20°C', icon: '🌧️' },
                ].map((forecast, idx) => (
                  <div key={idx} className="bg-white px-3 py-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center min-w-[80px]">
                    <span className="text-xl mb-2">{forecast.icon}</span>
                    <span className="font-bold text-xs text-gray-700">{forecast.day}</span>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{forecast.temps}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section: Tabs and Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-4">
              {['DATA', 'ANALYTICS', 'SMS'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-semibold text-sm transition-colors ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Table Controls */}
            <div className="flex justify-end gap-2 mb-4">
              <button className="bg-gray-800 text-white px-4 py-2 rounded shadow-sm flex items-center gap-2 text-xs font-semibold">
                📅 FILTER
              </button>
              <button className="bg-gray-800 text-white px-4 py-2 rounded shadow-sm flex items-center gap-2 text-xs font-semibold">
                Export to csv ⬇️
              </button>
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-200 text-xs text-gray-500 uppercase">
                    <th className="py-3 px-2 font-semibold">DATE & TIME</th>
                    <th className="py-3 px-2 font-semibold">air_temperature</th>
                    <th className="py-3 px-2 font-semibold">air_humidity</th>
                    <th className="py-3 px-2 font-semibold">air_pressure</th>
                    <th className="py-3 px-2 font-semibold">rain_gauge</th>
                    <th className="py-3 px-2 font-semibold">wind_speed</th>
                    <th className="py-3 px-2 font-semibold">heat_index</th>
                    <th className="py-3 px-2 font-semibold">battery</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 text-gray-700">
                      <td className="py-3 px-2 whitespace-nowrap">{row.date}</td>
                      <td className="py-3 px-2">{row.temp}</td>
                      <td className="py-3 px-2">{row.humidity}</td>
                      <td className="py-3 px-2">{row.pressure}</td>
                      <td className="py-3 px-2">{row.rain}</td>
                      <td className="py-3 px-2">{row.wind}</td>
                      <td className="py-3 px-2">{row.heat}</td>
                      <td className="py-3 px-2">{row.battery}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Metrics */}
        <div className="w-full lg:w-[320px] bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden shrink-0">
          <div className="bg-[#3B82F6] text-white p-4">
            <h2 className="font-bold text-lg">Live Metrics</h2>
            <p className="text-xs text-blue-100 mt-1">Latest record: May 11, 2026 - 1:03 pm</p>
          </div>
          
          <div className="p-0 divide-y divide-gray-100">
            {/* Metric Row Helper Component */}
            {[
              { icon: '🌡️', title: 'AIR TEMPERATURE', val: '34 °C', desc: '-', status: 'Hot' },
              { icon: '💧', title: 'AIR HUMIDITY', val: '62.8 %', desc: '-', status: 'Humid' },
              { icon: '⬇️', title: 'AIR PRESSURE', val: '100.6 hPa/mb', desc: 'Very strong low pressure — stormy, very cold', status: 'Very Cold' },
              { icon: '🌧️', title: 'RAIN GAUGE', val: '0 mm', desc: 'No precipitation recorded; conditions are dry.', status: 'No Rain' },
              { icon: '🍃', title: 'WIND SPEED', val: '2.88 kPH', desc: 'Wind felt on face, Ordinary wind vanes moved by wind. Leaves rustle.', status: 'Light Winds' },
              { icon: '⚠️', title: 'HEAT INDEX', val: '42.38 °C', desc: 'Heat cramps and heat exhaustion are very likely.', status: 'Danger' },
              { icon: '📈', title: 'BATTERY', val: '100', desc: '-', status: '-' },
            ].map((metric, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 hover:bg-gray-50 transition">
                <div className="text-2xl mt-1">{metric.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-gray-500 text-xs tracking-wider">{metric.title}</span>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">{metric.val}</div>
                      <div className="text-xs text-gray-400">{metric.status}</div>
                    </div>
                  </div>
                  {metric.desc !== '-' && (
                    <p className="text-xs text-gray-500 mt-1 pr-12 leading-relaxed">{metric.desc}</p>
                  )}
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