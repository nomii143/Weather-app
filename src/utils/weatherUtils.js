// Map OpenWeatherMap condition codes to adaptive themes
export const getWeatherTheme = (weatherCode, hour) => {
  const h = hour ?? new Date().getHours();
  const isNight = h < 6 || h >= 20;
  const isGoldenHour = (h >= 5 && h <= 7) || (h >= 18 && h <= 20);

  if (isGoldenHour && (weatherCode >= 800 && weatherCode <= 802)) {
    return {
      gradient: 'linear-gradient(135deg, #f97316 0%, #fb923c 25%, #f472b6 60%, #a855f7 100%)',
      name: 'golden',
      textClass: 'text-orange-100',
      accent: '#fb923c',
    };
  }

  if (isNight) {
    return {
      gradient: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      name: 'night',
      textClass: 'text-indigo-100',
      accent: '#818cf8',
    };
  }

  // Thunderstorm
  if (weatherCode >= 200 && weatherCode < 300) {
    return {
      gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)',
      name: 'thunderstorm',
      textClass: 'text-purple-100',
      accent: '#a78bfa',
    };
  }

  // Drizzle
  if (weatherCode >= 300 && weatherCode < 400) {
    return {
      gradient: 'linear-gradient(135deg, #374151 0%, #4b5563 50%, #6b7280 100%)',
      name: 'drizzle',
      textClass: 'text-gray-100',
      accent: '#94a3b8',
    };
  }

  // Rain
  if (weatherCode >= 500 && weatherCode < 600) {
    return {
      gradient: 'linear-gradient(135deg, #1e293b 0%, #334155 40%, #475569 100%)',
      name: 'rain',
      textClass: 'text-slate-100',
      accent: '#7dd3fc',
    };
  }

  // Snow
  if (weatherCode >= 600 && weatherCode < 700) {
    return {
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 40%, #7dd3fc 100%)',
      name: 'snow',
      textClass: 'text-blue-900',
      accent: '#38bdf8',
    };
  }

  // Atmosphere (fog, mist, haze)
  if (weatherCode >= 700 && weatherCode < 800) {
    return {
      gradient: 'linear-gradient(135deg, #d1d5db 0%, #9ca3af 50%, #6b7280 100%)',
      name: 'fog',
      textClass: 'text-gray-800',
      accent: '#9ca3af',
    };
  }

  // Clear sky
  if (weatherCode === 800) {
    return {
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 30%, #7dd3fc 60%, #fbbf24 100%)',
      name: 'clear',
      textClass: 'text-sky-50',
      accent: '#fbbf24',
    };
  }

  // Partly cloudy (801-802)
  if (weatherCode <= 802) {
    return {
      gradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 40%, #93c5fd 100%)',
      name: 'partly-cloudy',
      textClass: 'text-blue-50',
      accent: '#e0f2fe',
    };
  }

  // Overcast (803-804)
  return {
    gradient: 'linear-gradient(135deg, #374151 0%, #4b5563 40%, #6b7280 100%)',
    name: 'cloudy',
    textClass: 'text-gray-100',
    accent: '#d1d5db',
  };
};

export const getWeatherIcon = (weatherCode, isDay = true) => {
  if (weatherCode >= 200 && weatherCode < 300) return 'thunderstorm';
  if (weatherCode >= 300 && weatherCode < 400) return 'drizzle';
  if (weatherCode >= 500 && weatherCode < 600) return 'rain';
  if (weatherCode >= 600 && weatherCode < 700) return 'snow';
  if (weatherCode >= 700 && weatherCode < 800) return 'fog';
  if (weatherCode === 800) return isDay ? 'clear-day' : 'clear-night';
  if (weatherCode === 801 || weatherCode === 802) return 'partly-cloudy';
  return 'cloudy';
};

export const getUVLabel = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#22c55e' };
  if (uv <= 5) return { label: 'Moderate', color: '#eab308' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#9333ea' };
};

export const getWindDirection = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
  });
};

export const formatDay = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
  });
};

export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export const kelvinToCelsius = (k) => Math.round(k - 273.15);
export const kelvinToFahrenheit = (k) => Math.round((k - 273.15) * 9/5 + 32);

export const metersToKm = (m) => (m / 1000).toFixed(1);
export const mpsToKmh = (mps) => Math.round(mps * 3.6);
