# 🌤️ Live Weather Dashboard

A real-time weather monitoring dashboard built with React that displays live weather data with automatic updates, interactive charts, and AI-powered insights.

## ✨ Features

### Core Features
- **Real-time Data Updates**: Automatically refreshes weather data every 30-60 seconds
- **Live Metrics Display**: Shows 7 key weather metrics in interactive cards:
  - Temperature
  - Feels Like Temperature
  - Humidity
  - Wind Speed
  - Atmospheric Pressure
  - Visibility
  - UV Index

### Advanced Features
- **Trend Indicators**: Visual indicators showing increase/decrease in metrics
- **Critical Value Alerts**: Automatic warnings for extreme weather conditions
- **AI Insights**: Smart recommendations based on current weather patterns
- **Predictive Analytics**: Next value predictions using linear regression
- **Interactive Charts**: Line and bar charts showing historical trends
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### User Controls
- Adjustable refresh intervals (30s, 45s, 60s)
- Manual refresh button
- Real-time countdown timer
- Last update timestamp

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd weather-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🔧 Configuration

### Using Real Weather Data

The application currently uses simulated data for demonstration. To use real weather data:

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)

2. Open `src/services/weatherService.js`

3. Update the `fetchWeatherData` function call in `WeatherDashboard.jsx`:
```javascript
const data = await fetchWeatherData('YourCity', 'YOUR_API_KEY');
```

### Customizing Refresh Interval

Edit the default refresh interval in `WeatherDashboard.jsx`:
```javascript
const [refreshInterval, setRefreshInterval] = useState(30); // Change to desired seconds
```

### Customizing Alert Thresholds

Modify thresholds in `src/services/weatherService.js`:
```javascript
const thresholds = {
  temperature: { min: 0, max: 40 },
  humidity: { min: 20, max: 90 },
  // ... customize as needed
};
```

## 📊 Data Metrics

| Metric | Unit | Description |
|--------|------|-------------|
| Temperature | °C | Current air temperature |
| Feels Like | °C | Perceived temperature |
| Humidity | % | Relative humidity |
| Wind Speed | km/h | Wind velocity |
| Pressure | hPa | Atmospheric pressure |
| Visibility | km | Visibility distance |
| UV Index | 0-11 | UV radiation level |

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/styles/App.css`:
```css
/* Update gradient colors */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding New Metrics

1. Add metric to `weatherService.js`
2. Update the `metrics` array in `WeatherDashboard.jsx`
3. Add corresponding chart if needed

## 🏗️ Project Structure

```
weather-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── AlertPanel.jsx       # Alerts and insights display
│   │   ├── MetricCard.jsx       # Individual metric card
│   │   ├── WeatherChart.jsx     # Chart component
│   │   └── WeatherDashboard.jsx # Main dashboard
│   ├── services/
│   │   └── weatherService.js    # API and data logic
│   ├── styles/
│   │   └── App.css              # Global styles
│   ├── App.jsx                  # Root component
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

- **React 18**: UI framework
- **Recharts**: Data visualization
- **Vite**: Build tool and dev server
- **CSS3**: Styling with animations

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- Desktop (1400px+)
- Tablet (768px - 1399px)
- Mobile (< 768px)

## 🔮 AI Features

### Insights Generation
The dashboard analyzes current weather data and provides:
- High temperature warnings
- Humidity comfort alerts
- Wind speed advisories
- UV protection recommendations
- Temperature trend predictions

### Predictive Analytics
Uses simple linear regression to predict next values for:
- Temperature
- Humidity
- Wind Speed
- Pressure
- UV Index

## 🚦 Alert System

Alerts are triggered when values exceed safe thresholds:
- 🔴 **Critical**: Immediate action required
- 🟡 **Warning**: Caution advised
- 🔵 **Info**: General information

## 📈 Performance

- Lightweight bundle size
- Efficient re-rendering with React hooks
- Optimized chart rendering
- Minimal API calls

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Weather data simulation inspired by real-world patterns
- Chart library: Recharts
- Icons: Unicode emoji

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Note**: This dashboard uses simulated data by default. For production use with real weather data, obtain an API key from OpenWeatherMap and configure it in the weatherService.js file.