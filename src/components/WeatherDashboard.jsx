import React, { useState, useEffect, useCallback } from 'react'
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

      <div className="cities-list-wrapper">
        <div className="cities-list-header">
          <span>City</span>
          <span>Condition</span>
          <span>Temperature</span>
          <span>Humidity</span>
          <span>Wind Speed</span>
        </div>

        <div className="cities-list">
          {citiesData.map((cityData, cityIndex) => (
            <div key={cityIndex} className="city-list-row">
              <div className="city-list-cell city-primary-cell">
                <span className="city-icon">📍</span>
                <span className="city-list-name">{cityData.city}</span>
              </div>

              <div className="city-list-cell" data-label="Condition">
                <span className="condition-badge">{cityData.condition}</span>
              </div>

              <div className="city-list-cell" data-label="Temperature">
                <span className={`metric-pill ${isCritical('temperature', cityData.temperature) ? 'critical' : ''}`}>
                  <span className="metric-pill-icon">🌡️</span>
                  {cityData.temperature}°C
                </span>
              </div>

              <div className="city-list-cell" data-label="Humidity">
                <span className={`metric-pill ${isCritical('humidity', cityData.humidity) ? 'critical' : ''}`}>
                  <span className="metric-pill-icon">💧</span>
                  {cityData.humidity}%
                </span>
              </div>

              <div className="city-list-cell" data-label="Wind Speed">
                <span className={`metric-pill ${isCritical('windSpeed', cityData.windSpeed) ? 'critical' : ''}`}>
                  <span className="metric-pill-icon">💨</span>
                  {cityData.windSpeed} km/h
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard

// Made with Bob
