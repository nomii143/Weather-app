import React from 'react';
import {
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning,
  CloudDrizzle, Wind, Eye, Moon, CloudFog, Cloudy
} from 'lucide-react';

const WeatherIcon = ({ code, size = 48, className = '' }) => {
  const s = size;
  const iconClass = `${className}`;

  // Thunderstorm
  if (code >= 200 && code < 300) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <CloudLightning size={s} className={`text-yellow-300 animate-pulse ${iconClass}`} />
      </div>
    );
  }

  // Drizzle
  if (code >= 300 && code < 400) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <CloudDrizzle size={s} className={`text-blue-300 animate-bounce ${iconClass}`} style={{ animationDuration: '2s' }} />
      </div>
    );
  }

  // Rain
  if (code >= 500 && code < 600) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <CloudRain size={s} className={`text-blue-400 ${iconClass}`} style={{ animation: 'float 3s ease-in-out infinite' }} />
      </div>
    );
  }

  // Snow
  if (code >= 600 && code < 700) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <CloudSnow size={s} className={`text-sky-200 animate-pulse ${iconClass}`} style={{ animationDuration: '2.5s' }} />
      </div>
    );
  }

  // Fog / Mist
  if (code >= 700 && code < 800) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <CloudFog size={s} className={`text-gray-300 animate-pulse ${iconClass}`} style={{ animationDuration: '3s' }} />
      </div>
    );
  }

  // Clear
  if (code === 800) {
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour >= 20;
    if (isNight) {
      return (
        <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
          <Moon size={s} className={`text-indigo-200 animate-pulse ${iconClass}`} style={{ animationDuration: '4s' }} />
        </div>
      );
    }
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <Sun size={s} className={`text-yellow-300 animate-spin-slow ${iconClass}`} />
      </div>
    );
  }

  // Partly cloudy 801-802
  if (code === 801 || code === 802) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <div className="relative">
          <Sun size={Math.round(s * 0.65)} className="text-yellow-300 absolute -top-1 -right-1 animate-spin-slow" />
          <Cloud size={s} className={`text-white animate-drift ${iconClass}`} />
        </div>
      </div>
    );
  }

  // Overcast 803-804
  if (code >= 803) {
    return (
      <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
        <Cloudy size={s} className={`text-gray-300 animate-drift ${iconClass}`} />
      </div>
    );
  }

  // Default
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: s, height: s }}>
      <Cloud size={s} className={`text-white animate-drift ${iconClass}`} />
    </div>
  );
};

export default WeatherIcon;
