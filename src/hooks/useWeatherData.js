import { useState, useEffect } from 'react';

// Mock initial data (simulating a database payload)
const INITIAL_TABLE_DATA = Array(7).fill(null).map((_, i) => ({
  id: i,
  date: `May ${11 - i}, 2026 - 1:03 pm`,
  temp: (34 - (Math.random() * 2)).toFixed(1),
  humidity: (62.8 + (Math.random() * 5)).toFixed(1),
  pressure: (100.6 + (Math.random() * 2)).toFixed(1),
  rain: 0,
  wind: (2.88 + Math.random()).toFixed(2),
  heat: (43.38 - (Math.random() * 3)).toFixed(2),
  battery: 100,
}));

export const useWeatherData = () => {
  const [activeTab, setActiveTab] = useState('DATA');
  const [isLoading, setIsLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [liveMetrics, setLiveMetrics] = useState(null);

  // Simulate an API fetch
  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      
      // Simulate network delay (e.g., 800ms)
      await new Promise(resolve => setTimeout(resolve, 800));

      setTableData(INITIAL_TABLE_DATA);
      
      // Set the most recent reading as the live metric
      setLiveMetrics({
        temp: INITIAL_TABLE_DATA[0].temp,
        humidity: INITIAL_TABLE_DATA[0].humidity,
        pressure: INITIAL_TABLE_DATA[0].pressure,
        rain: INITIAL_TABLE_DATA[0].rain,
        wind: INITIAL_TABLE_DATA[0].wind,
        heat: INITIAL_TABLE_DATA[0].heat,
        battery: INITIAL_TABLE_DATA[0].battery,
        lastUpdated: INITIAL_TABLE_DATA[0].date
      });

      setIsLoading(false);
    };

    fetchDashboardData();
  }, []);

  return {
    activeTab,
    setActiveTab,
    isLoading,
    tableData,
    liveMetrics
  };
};