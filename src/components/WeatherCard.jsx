import React from 'react';
import {
  Wind, Droplets, Eye, Thermometer, Gauge, ArrowUp, ArrowDown,
  Sunrise, Sunset, Umbrella
} from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { getUVLabel, getWindDirection, formatTime, mpsToKmh, metersToKm } from '../utils/weatherUtils';

const StatCard = ({ icon, label, value, sub, accent }) => (
  <div className="glass-card p-4 flex flex-col gap-2 lift-card">
    <div className="flex items-center gap-2 text-white/60 text-xs font-medium uppercase tracking-wide">
      {icon}
      {label}
    </div>
    <div className="text-white text-xl sm:text-2xl font-bold leading-tight">{value}</div>
    {sub && <div className="text-white/50 text-xs">{sub}</div>}
    {accent && (
      <div className="h-1 rounded-full mt-1" style={{ background: accent, width: '60%' }} />
    )}
  </div>
);

const WeatherCard = ({ weather, unit }) => {
  if (!weather) return null;

  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const speedUnit = unit === 'metric' ? 'km/h' : 'mph';
  const windSpeed = unit === 'metric'
    ? mpsToKmh(weather.wind?.speed || 0)
    : Math.round((weather.wind?.speed || 0) * 2.237);

  const code = weather.weather?.[0]?.id || 800;
  const uvData = getUVLabel(weather.uvi || 0);
  const visibility = metersToKm(weather.visibility || 10000);
  const windDir = getWindDirection(weather.wind?.deg || 0);

  return (
    <div className="w-full">
      {/* Main Hero */}
      <div className="glass-card p-6 md:p-8 mb-6 text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 50% 30%, white 0%, transparent 70%)' }} />

        <div className="flex flex-col items-center gap-2">
          <WeatherIcon code={code} size={96} />

          <div className="mt-2">
            <div className="text-white/80 text-lg font-medium capitalize">
              {weather.weather?.[0]?.description}
            </div>
          </div>

          {/* Temp */}
          <div className="flex items-start gap-1 mt-1">
            <span className="text-white font-black" style={{ fontSize: 'clamp(4rem, 12vw, 7rem)', lineHeight: 1 }}>
              {Math.round(weather.main?.temp || 0)}
            </span>
            <span className="text-white/70 text-4xl font-light mt-4">{tempUnit}</span>
          </div>

          {/* Feels like + high/low */}
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-white/70 text-sm">
            <span className="flex items-center gap-1">
              <Thermometer size={14} />
              Feels {Math.round(weather.main?.feels_like || 0)}{tempUnit}
            </span>
            <span className="flex items-center gap-1">
              <ArrowUp size={14} className="text-orange-300" />
              {Math.round(weather.main?.temp_max || 0)}{tempUnit}
            </span>
            <span className="flex items-center gap-1">
              <ArrowDown size={14} className="text-blue-300" />
              {Math.round(weather.main?.temp_min || 0)}{tempUnit}
            </span>
          </div>

          {/* Location */}
          <div className="text-white/60 text-sm mt-1">
            {weather.name}, {weather.sys?.country}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard
          icon={<Wind size={14} />}
          label="Wind"
          value={`${windSpeed} ${speedUnit}`}
          sub={`Direction: ${windDir}`}
        />
        <StatCard
          icon={<Droplets size={14} />}
          label="Humidity"
          value={`${weather.main?.humidity}%`}
          sub="Relative humidity"
          accent={`hsl(${220 - weather.main?.humidity}, 80%, 60%)`}
        />
        <StatCard
          icon={<Eye size={14} />}
          label="Visibility"
          value={`${visibility} km`}
          sub="Clear view"
        />
        <StatCard
          icon={<Gauge size={14} />}
          label="Pressure"
          value={`${weather.main?.pressure} hPa`}
          sub="Sea level"
        />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<Sunrise size={14} className="text-orange-300" />}
          label="Sunrise"
          value={formatTime(weather.sys?.sunrise)}
          sub="Morning"
        />
        <StatCard
          icon={<Sunset size={14} className="text-pink-300" />}
          label="Sunset"
          value={formatTime(weather.sys?.sunset)}
          sub="Evening"
        />
        <StatCard
          icon={<Umbrella size={14} />}
          label="Cloud Cover"
          value={`${weather.clouds?.all || 0}%`}
          sub="Cloud percentage"
        />
        <StatCard
          icon={<Thermometer size={14} />}
          label="Dew Point"
          value={`${Math.round((weather.main?.temp || 0) - ((100 - (weather.main?.humidity || 0)) / 5))}${tempUnit}`}
          sub="Moisture level"
        />
      </div>
    </div>
  );
};

export default WeatherCard;
