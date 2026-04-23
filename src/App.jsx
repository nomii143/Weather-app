import React, { useEffect, useCallback } from 'react';
import { AlertCircle, Thermometer, RefreshCw } from 'lucide-react';
import AeroLogo from './components/AeroLogo';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import { useWeather } from './hooks/useWeather';
import { getWeatherTheme } from './utils/weatherUtils';

// Loading skeleton
const Skeleton = ({ className }) => (
  <div className={`animate-pulse rounded-2xl bg-white/10 ${className}`} />
);

const LoadingState = () => (
  <div className="space-y-4 w-full">
    <Skeleton className="h-64 w-full" />
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
      {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
      {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
    </div>
  </div>
);

// Welcome screen
const WelcomeScreen = ({ onDemo }) => (
  <div className="glass-card p-6 sm:p-10 text-center max-w-md mx-auto">
    <div className="flex justify-center mb-6">
      <AeroLogo size={72} />
    </div>
    <h2 className="text-white text-xl sm:text-2xl font-bold mb-2">Welcome to AeroWeather</h2>
    <p className="text-white/60 text-sm mb-6 leading-relaxed">
      Search for any city above, or use your current location to get a real-time advanced weather dashboard.
    </p>
    <div className="text-white/40 text-xs space-y-1">
      <div>🌤 Current conditions + 7-day forecast</div>
      <div>📊 Interactive 24h temperature chart</div>
      <div>🎨 Adaptive theme based on weather</div>
    </div>
  </div>
);

function App() {
  const {
    weather, forecast, loading, error,
    unit, fetchWeather, fetchByCoords, searchCity,
    toggleUnit, setError
  } = useWeather();

  const theme = weather
    ? getWeatherTheme(weather.weather?.[0]?.id || 800)
    : { gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', textClass: 'text-white', accent: '#7dd3fc' };

  // Auto-geolocate on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        () => {} // Silent fail - show welcome screen
      );
    }
  }, []);

  const handleSearch = useCallback((lat, lon, name) => {
    fetchWeather(lat, lon, name);
  }, [fetchWeather]);

  const handleRefresh = useCallback(() => {
    if (weather) fetchWeather(weather.coord.lat, weather.coord.lon, weather.name);
  }, [weather, fetchWeather]);

  return (
    <div
      className="min-h-screen transition-all duration-1000 ease-in-out"
      style={{ background: theme.gradient }}
    >
      {/* Background mesh overlay */}
      <div className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top left, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,0,0,0.15) 0%, transparent 50%)',
        }}
      />

      {/* Noise texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-6 md:py-10">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <AeroLogo size={40} />
            <div>
              <h1 className="text-white font-black text-lg sm:text-xl leading-none tracking-tight">AeroWeather</h1>
              <p className="text-white/50 text-xs font-medium">Advanced Weather Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Unit toggle */}
            <button
              onClick={toggleUnit}
              className="glass-card px-3 py-2 text-white font-bold text-sm flex items-center gap-1.5 hover:bg-white/20 transition-colors"
            >
              <Thermometer size={14} />
              {unit === 'metric' ? '°C' : '°F'}
            </button>

            {/* Refresh */}
            {weather && (
              <button
                onClick={handleRefresh}
                className="glass-card px-3 py-2 text-white hover:bg-white/20 transition-colors"
                title="Refresh weather"
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              </button>
            )}
          </div>
        </header>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            onLocationSearch={fetchByCoords}
            searchCity={searchCity}
          />
        </div>

        {/* Error */}
        {error && (
          <div className="glass-card flex items-start gap-3 p-4 mb-6 border border-red-400/30 bg-red-500/10">
            <AlertCircle size={18} className="text-red-300 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-red-200 font-semibold text-sm">Error</div>
              <div className="text-red-300/80 text-xs mt-0.5">{error}</div>
              {error.includes('API key') && (
                <div className="text-white/60 text-xs mt-2 font-mono bg-black/20 rounded-lg p-2">
                  1. Get free key at openweathermap.org<br />
                  2. Create .env file in project root<br />
                  3. Add: REACT_APP_WEATHER_API_KEY=your_key<br />
                  4. Restart: npm start
                </div>
              )}
            </div>
            <button onClick={() => setError(null)} className="ml-auto text-white/40 hover:text-white text-xl leading-none">&times;</button>
          </div>
        )}

        {/* Main content */}
        {loading && <LoadingState />}

        {!loading && !weather && !error && (
          <WelcomeScreen />
        )}

        {!loading && weather && (
          <div className="space-y-6">
            <WeatherCard weather={weather} unit={unit} />
            {forecast && <Forecast forecast={forecast} unit={unit} />}
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-white/30 text-xs mt-10">
          AeroWeather • Powered by OpenWeatherMap • {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

export default App;
