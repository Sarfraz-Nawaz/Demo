// Weather API Service
// Using simulated data for demonstration. Replace with real API key for production.

// List of Indian cities to monitor
export const INDIAN_CITIES = [
  'Chennai',
  'Bangalore',
  'Delhi',
  'Pondicherry',
  'Mumbai',
  'Kolkata',
  'Hyderabad',
  'Pune'
];

// Simulate weather data for a specific city
export const generateWeatherData = (city = 'Chennai') => {
  const temp = Math.round(15 + Math.random() * 20); // 15-35°C
  const humidity = Math.round(40 + Math.random() * 50); // 40-90%
  const windSpeed = Math.round(5 + Math.random() * 25); // 5-30 km/h
  const pressure = Math.round(980 + Math.random() * 50); // 980-1030 hPa
  const visibility = Math.round(5 + Math.random() * 10); // 5-15 km
  const uvIndex = Math.round(Math.random() * 11); // 0-11
  
  const conditions = ['Clear', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Sunny'];
  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  
  return {
    city,
    temperature: temp,
    feelsLike: temp + Math.round((Math.random() - 0.5) * 4),
    humidity,
    windSpeed,
    pressure,
    visibility,
    uvIndex,
    condition,
    timestamp: new Date().toISOString()
  };
};

// Fetch weather data for all cities
export const fetchAllCitiesWeatherData = async (apiKey = '') => {
  const weatherDataPromises = INDIAN_CITIES.map(city =>
    fetchWeatherData(city, apiKey)
  );
  
  try {
    const allData = await Promise.all(weatherDataPromises);
    return allData;
  } catch (error) {
    console.error('Error fetching weather data for all cities:', error);
    return INDIAN_CITIES.map(city => generateWeatherData(city));
  }
};

// Fetch real weather data (requires API key)
export const fetchWeatherData = async (city = 'Chennai', apiKey = '') => {
  // If no API key provided, use simulated data
  if (!apiKey) {
    return generateWeatherData(city);
  }
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    
    return {
      city: data.name,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000), // Convert m to km
      uvIndex: 0, // Requires separate API call
      condition: data.weather[0].main,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return generateWeatherData();
  }
};

// Calculate trend (increase/decrease)
export const calculateTrend = (current, previous) => {
  if (!previous) return 0;
  return current - previous;
};

// Check if value is critical
export const isCritical = (metric, value) => {
  const thresholds = {
    temperature: { min: 0, max: 40 },
    humidity: { min: 20, max: 90 },
    windSpeed: { min: 0, max: 50 },
    pressure: { min: 950, max: 1050 },
    uvIndex: { min: 0, max: 8 }
  };
  
  const threshold = thresholds[metric];
  if (!threshold) return false;
  
  return value < threshold.min || value > threshold.max;
};

// Generate AI insights
export const generateInsights = (currentData, historicalData) => {
  const insights = [];
  
  if (currentData.temperature > 30) {
    insights.push({
      type: 'warning',
      message: 'High temperature detected. Stay hydrated and avoid prolonged sun exposure.'
    });
  }
  
  if (currentData.humidity > 80) {
    insights.push({
      type: 'info',
      message: 'High humidity levels may cause discomfort. Consider using dehumidifiers.'
    });
  }
  
  if (currentData.windSpeed > 40) {
    insights.push({
      type: 'warning',
      message: 'Strong winds detected. Secure loose objects and avoid outdoor activities.'
    });
  }
  
  if (currentData.uvIndex > 7) {
    insights.push({
      type: 'warning',
      message: 'Very high UV index. Use sunscreen and protective clothing.'
    });
  }
  
  if (historicalData.length >= 3) {
    const temps = historicalData.slice(-3).map(d => d.temperature);
    const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
    
    if (currentData.temperature > avgTemp + 3) {
      insights.push({
        type: 'info',
        message: 'Temperature rising rapidly. Expect warmer conditions ahead.'
      });
    } else if (currentData.temperature < avgTemp - 3) {
      insights.push({
        type: 'info',
        message: 'Temperature dropping. Cooler weather expected.'
      });
    }
  }
  
  return insights;
};

// Predict next value (simple linear prediction)
export const predictNextValue = (historicalData, metric) => {
  if (historicalData.length < 2) return null;
  
  const recentData = historicalData.slice(-5);
  const values = recentData.map(d => d[metric]);
  
  // Simple linear regression
  const n = values.length;
  const sumX = (n * (n + 1)) / 2;
  const sumY = values.reduce((a, b) => a + b, 0);
  const sumXY = values.reduce((sum, y, i) => sum + (i + 1) * y, 0);
  const sumX2 = (n * (n + 1) * (2 * n + 1)) / 6;
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  const prediction = slope * (n + 1) + intercept;
  
  return Math.round(prediction * 10) / 10;
};

// Made with Bob
