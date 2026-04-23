import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Droplets, Wind, ArrowUp, ArrowDown } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { formatTime, formatDay, formatDate } from '../utils/weatherUtils';

// Custom tooltip for chart
const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-3 py-2 text-white text-xs">
        <div className="font-semibold">{label}</div>
        <div className="text-white/80">{payload[0].value}° {unit === 'metric' ? 'C' : 'F'}</div>
        {payload[1] && <div className="text-blue-300">{payload[1].value}° feels</div>}
      </div>
    );
  }
  return null;
};

// Hourly item
const HourlyItem = ({ item, unit }) => {
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  return (
    <div className="glass-card flex-shrink-0 w-20 flex flex-col items-center gap-2 p-3 lift-card text-center">
      <div className="text-white/60 text-xs font-medium">{formatTime(item.time)}</div>
      <WeatherIcon code={item.icon} size={28} />
      <div className="text-white font-bold text-sm">{item.temp}{tempUnit}</div>
      {item.pop > 0 && (
        <div className="flex items-center gap-0.5 text-blue-300 text-xs">
          <Droplets size={10} />
          {item.pop}%
        </div>
      )}
    </div>
  );
};

// Daily row
const DailyItem = ({ item, unit, isToday }) => {
  const tempUnit = unit === 'metric' ? '°' : '°';
  return (
    <div className={`glass-card flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 lift-card ${isToday ? 'border border-white/30' : ''}`}>
      {/* Day */}
      <div className="w-16 sm:w-14 flex-shrink-0">
        <div className={`font-semibold text-sm ${isToday ? 'text-white' : 'text-white/80'}`}>
          {isToday ? 'Today' : formatDay(item.dt)}
        </div>
        <div className="text-white/50 text-xs">{formatDate(item.dt)}</div>
      </div>

      {/* Icon */}
      <div className="flex-shrink-0">
        <WeatherIcon code={item.icon} size={36} />
      </div>

      {/* Description */}
      <div className="flex-1 min-w-0">
        <div className="text-white/80 text-xs font-medium capitalize truncate">{item.description}</div>
        {item.pop > 0 && (
          <div className="flex items-center gap-1 text-blue-300 text-xs mt-0.5">
            <Droplets size={10} />
            {item.pop}% rain
          </div>
        )}
      </div>

      {/* Wind */}
      <div className="hidden sm:flex items-center gap-1 text-white/60 text-xs w-16 flex-shrink-0">
        <Wind size={12} />
        {item.wind} {unit === 'metric' ? 'km/h' : 'mph'}
      </div>

      {/* Temps */}
      <div className="ml-auto sm:ml-0 flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-0.5 text-orange-300 font-bold text-sm">
          <ArrowUp size={12} />
          {item.tempMax}{tempUnit}
        </div>
        <div className="flex items-center gap-0.5 text-blue-300 font-medium text-sm">
          <ArrowDown size={12} />
          {item.tempMin}{tempUnit}
        </div>
      </div>
    </div>
  );
};

const Forecast = ({ forecast, unit }) => {
  const [activeTab, setActiveTab] = useState('weekly');

  if (!forecast) return null;

  const chartData = forecast.hourly.map(h => ({
    time: formatTime(h.time),
    temp: h.temp,
    feels: h.feels,
  }));

  return (
    <div className="w-full space-y-6">
      {/* Tab switcher */}
      <div className="glass-card flex flex-wrap sm:flex-nowrap justify-center p-1 gap-1 w-full sm:w-fit mx-auto">
        {['weekly', 'hourly', 'chart'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all capitalize ${
              activeTab === tab
                ? 'bg-white text-gray-800 shadow'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab === 'chart' ? '24h Chart' : tab === 'weekly' ? '7-Day' : 'Hourly'}
          </button>
        ))}
      </div>

      {/* Weekly Forecast */}
      {activeTab === 'weekly' && (
        <div className="space-y-3">
          <h3 className="text-white font-bold text-lg px-1">7-Day Forecast</h3>
          {forecast.daily.map((day, i) => (
            <DailyItem key={day.dt} item={day} unit={unit} isToday={i === 0} />
          ))}
        </div>
      )}

      {/* Hourly Forecast */}
      {activeTab === 'hourly' && (
        <div>
          <h3 className="text-white font-bold text-lg px-1 mb-3">Next 24 Hours</h3>
          <div className="flex gap-3 overflow-x-auto pb-3">
            {forecast.hourly.map((item) => (
              <HourlyItem key={item.time} item={item} unit={unit} />
            ))}
          </div>
        </div>
      )}

      {/* Temperature Chart */}
      {activeTab === 'chart' && (
        <div>
          <h3 className="text-white font-bold text-lg px-1 mb-3">Temperature Trend (24h)</h3>
          <div className="glass-card p-4">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="feelsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7dd3fc" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7dd3fc" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip unit={unit} />} />
                <Area
                  type="monotone"
                  dataKey="temp"
                  name="Temperature"
                  stroke="#fbbf24"
                  strokeWidth={2.5}
                  fill="url(#tempGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: '#fbbf24', stroke: 'white', strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="feels"
                  name="Feels Like"
                  stroke="#7dd3fc"
                  strokeWidth={2}
                  fill="url(#feelsGrad)"
                  strokeDasharray="4 2"
                  dot={false}
                  activeDot={{ r: 4, fill: '#7dd3fc', stroke: 'white', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-2">
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <div className="w-4 h-0.5 bg-yellow-300 rounded" />
                Temperature
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <div className="w-4 h-0.5 bg-sky-300 rounded" style={{ borderTop: '1px dashed' }} />
                Feels Like
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Forecast;
