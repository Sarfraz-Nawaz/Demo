import React from 'react'

const MetricCard = ({ title, value, unit, icon, trend, isCritical, prediction }) => {
  const getTrendIcon = () => {
    if (trend > 0) return '↑';
    if (trend < 0) return '↓';
    return '→';
  };

  const getTrendClass = () => {
    if (trend > 0) return 'trend-up';
    if (trend < 0) return 'trend-down';
    return 'trend-neutral';
  };

  return (
    <div className={`metric-card ${isCritical ? 'critical' : ''}`}>
      <div className="metric-header">
        <span className="metric-icon">{icon}</span>
        <h3 className="metric-title">{title}</h3>
      </div>
      
      <div className="metric-value">
        <span className="value">{value}</span>
        <span className="unit">{unit}</span>
      </div>
      
      {trend !== undefined && trend !== 0 && (
        <div className={`metric-trend ${getTrendClass()}`}>
          <span className="trend-icon">{getTrendIcon()}</span>
          <span className="trend-value">{Math.abs(trend).toFixed(1)}{unit}</span>
        </div>
      )}
      
      {prediction !== null && prediction !== undefined && (
        <div className="metric-prediction">
          <span className="prediction-label">Next: </span>
          <span className="prediction-value">{prediction}{unit}</span>
        </div>
      )}
      
      {isCritical && (
        <div className="critical-badge">
          ⚠️ Critical
        </div>
      )}
    </div>
  );
};

export default MetricCard

// Made with Bob
