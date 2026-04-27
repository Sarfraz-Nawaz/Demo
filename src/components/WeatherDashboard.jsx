import React, { useState, useEffect, useCallback } from 'react'
import MetricCard from './MetricCard'
import {
  fetchAllCitiesWeatherData,
  isCritical,
  INDIAN_CITIES
} from '../services/weatherService'

const WeatherDashboard = () => {
  const [citiesData, setCitiesData] = useState([]);
  const [historicalData, setHistoricalData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  const updateWeatherData = useCallback(async () => {
    try {
      const allData = await fetchAllCitiesWeatherData();
      
      setCitiesData(allData);
      
      // Update historical data for each city
      setHistoricalData(prev => {
        const updated = { ...prev };
        allData.forEach(cityData => {
          const cityHistory = updated[cityData.city] || [];
          updated[cityData.city] = [...cityHistory, cityData].slice(-20);
        });
        return updated;
      });
      
      setIsLoading(false);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error updating weather data:', error);
      setIsLoading(false);
    }
  }, [historicalData]);

  // Initial data fetch
  useEffect(() => {
    updateWeatherData();
  }, []);

  // Auto-refresh every 1 minute (60000 milliseconds)
  useEffect(() => {
    const intervalId = setInterval(() => {
      updateWeatherData();
    }, 60000);

    return () => clearInterval(intervalId);
  }, [updateWeatherData]);


  if (isLoading || citiesData.length === 0) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading weather data for all cities...</p>
      </div>
    );
  }

  return (
    <div className="weather-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">🌤️ India Weather Dashboard</h1>
          <div className="location-info">
            <span className="location-icon">📍</span>
            <span className="location-name">{INDIAN_CITIES.length} Cities</span>
            {lastUpdate && (
              <span className="last-update">
                Last updated: {lastUpdate.toLocaleTimeString('en-IN')}
              </span>
            )}
            <span className="auto-refresh-badge">🔄 Auto-refresh: 1 min</span>
          </div>
        </div>
      </header>

      <div className="cities-container">
        {citiesData.map((cityData, cityIndex) => {
          const metrics = [
            {
              title: 'Temperature',
              value: cityData.temperature,
              unit: '°C',
              icon: '🌡️',
              trend: 0,
              isCritical: isCritical('temperature', cityData.temperature),
              prediction: null,
              dataKey: 'temperature',
              chartColor: '#ef4444'
            },
            {
              title: 'Humidity',
              value: cityData.humidity,
              unit: '%',
              icon: '💧',
              trend: 0,
              isCritical: isCritical('humidity', cityData.humidity),
              prediction: null,
              dataKey: 'humidity',
              chartColor: '#3b82f6'
            },
            {
              title: 'Wind Speed',
              value: cityData.windSpeed,
              unit: ' km/h',
              icon: '💨',
              trend: 0,
              isCritical: isCritical('windSpeed', cityData.windSpeed),
              prediction: null,
              dataKey: 'windSpeed',
              chartColor: '#06b6d4'
            }
          ];

          return (
            <div key={cityIndex} className="city-card">
              <div className="city-header">
                <h2 className="city-name">
                  <span className="city-icon">📍</span>
                  {cityData.city}
                </h2>
                <span className="condition-badge">{cityData.condition}</span>
              </div>
              
              <div className="metrics-grid">
                {metrics.map((metric, index) => (
                  <MetricCard
                    key={index}
                    title={metric.title}
                    value={metric.value}
                    unit={metric.unit}
                    icon={metric.icon}
                    trend={metric.trend}
                    isCritical={metric.isCritical}
                    prediction={metric.prediction}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherDashboard

// Made with Bob
