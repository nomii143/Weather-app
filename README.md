# 🌤 AeroWeather — Advanced Weather Dashboard

A beautiful, production-grade weather dashboard built with React, featuring adaptive themes, glassmorphism UI, 7-day forecasts, interactive charts, and animated weather icons.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Get your FREE API key
1. Sign up at [openweathermap.org](https://home.openweathermap.org/users/sign_up)
2. Go to **API Keys** in your account dashboard
3. Copy your key

### 3. Set up environment
```bash
# Rename the example file
cp .env.example .env

# Edit .env and paste your API key
REACT_APP_WEATHER_API_KEY=your_key_here
```

### 4. Start the app
```bash
npm start
```

App opens at **http://localhost:3000** 🎉

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎨 Adaptive Theme | Background gradient changes based on weather (clear, rain, storm, snow, night, golden hour) |
| 🔍 City Search | Autocomplete search with geocoding — type any city worldwide |
| 📍 My Location | One-click geolocation for instant local weather |
| 🌡 Current Weather | Temperature, feels like, high/low, humidity, wind, pressure, visibility |
| 📅 7-Day Forecast | Daily high/low temps, precipitation chance, wind speed |
| ⏱ 24h Hourly | Hour-by-hour conditions for the next 24 hours |
| 📊 Interactive Chart | Recharts area chart showing 24h temperature + feels-like trend |
| 🌅 Sun Times | Sunrise and sunset times |
| 💧 Precipitation | Rain probability shown on daily and hourly cards |
| 🌬 Wind Direction | Compass-based wind direction indicator |
| °C / °F Toggle | Switch between metric and imperial units |
| 🔄 Refresh Button | Manual refresh of current weather data |
| 📱 Mobile First | Fully responsive, works great on phones |
| 🪟 Glassmorphism | Frosted glass cards throughout the UI |
| ✨ Animations | Spinning sun, drifting clouds, pulsing rain, bouncing snow |

---

## 🏗 Project Structure

```
aeroweather/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AeroLogo.jsx       # SVG logo (cloud + compass)
│   │   ├── WeatherIcon.jsx    # Animated weather icons
│   │   ├── SearchBar.jsx      # Autocomplete search
│   │   ├── WeatherCard.jsx    # Current weather hero + stats
│   │   └── Forecast.jsx       # 7-day, hourly, chart tabs
│   ├── hooks/
│   │   └── useWeather.js      # API calls, state management
│   ├── utils/
│   │   └── weatherUtils.js    # Theme mapping, formatters
│   ├── App.jsx                # Root app + layout
│   ├── index.js
│   └── index.css              # Tailwind + custom styles
├── .env.example               # API key template
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🎨 Weather Themes

| Condition | Theme |
|-----------|-------|
| ☀️ Clear Day | Sky blue → Amber |
| 🌙 Night | Deep navy → Dark indigo |
| 🌅 Golden Hour | Orange → Pink → Purple |
| ⛈ Thunderstorm | Dark indigo → Electric purple |
| 🌧 Rain | Charcoal → Slate blue |
| 🌫 Fog/Mist | Light gray → Medium gray |
| ❄️ Snow | Ice white → Light blue |
| ⛅ Partly Cloudy | Sky blue → Light blue |
| ☁️ Overcast | Dark gray → Medium gray |

---

## 🔧 Tech Stack

- **React 18** — UI framework
- **Tailwind CSS** — Utility-first styling
- **Recharts** — Interactive temperature charts
- **Lucide React** — Beautiful icon library
- **Axios** — HTTP client for API calls
- **OpenWeatherMap API** — Weather data (free tier available)

---

## 📝 Notes

- The free OpenWeatherMap API tier allows 60 calls/minute
- Weather data refreshes on each search or manual refresh
- Geolocation requires browser permission (HTTPS or localhost)
- The app gracefully handles API errors with helpful messages

---

Made with ❤️ using React + Tailwind
