import { useState, useCallback } from 'react';
import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'

  const fetchWeather = useCallback(async (lat, lon, cityName) => {
    setLoading(true);
    setError(null);
    try {
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`),
        axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}&cnt=40`),
      ]);

      setWeather({ ...currentRes.data, cityName: cityName || currentRes.data.name });

      // Process 5-day/3-hour forecast into daily + hourly
      const raw = forecastRes.data.list;

      // Hourly: next 24h (8 entries × 3h = 24h)
      const hourly = raw.slice(0, 8).map(item => ({
        time: item.dt,
        temp: Math.round(item.main.temp),
        feels: Math.round(item.main.feels_like),
        icon: item.weather[0].id,
        desc: item.weather[0].description,
        humidity: item.main.humidity,
        wind: Math.round(item.wind.speed),
        pop: Math.round((item.pop || 0) * 100),
      }));

      // Daily: group by day
      const dayMap = {};
      raw.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        if (!dayMap[date]) {
          dayMap[date] = {
            dt: item.dt,
            temps: [],
            icons: [],
            descriptions: [],
            pop: [],
            humidity: [],
            wind: [],
          };
        }
        dayMap[date].temps.push(item.main.temp);
        dayMap[date].icons.push(item.weather[0].id);
        dayMap[date].descriptions.push(item.weather[0].description);
        dayMap[date].pop.push(item.pop || 0);
        dayMap[date].humidity.push(item.main.humidity);
        dayMap[date].wind.push(item.wind.speed);
      });

      const daily = Object.entries(dayMap).slice(0, 7).map(([date, data]) => ({
        dt: data.dt,
        date,
        tempMax: Math.round(Math.max(...data.temps)),
        tempMin: Math.round(Math.min(...data.temps)),
        icon: data.icons[Math.floor(data.icons.length / 2)],
        description: data.descriptions[Math.floor(data.descriptions.length / 2)],
        pop: Math.round(Math.max(...data.pop) * 100),
        humidity: Math.round(data.humidity.reduce((a, b) => a + b) / data.humidity.length),
        wind: Math.round(Math.max(...data.wind)),
      }));

      setForecast({ hourly, daily });
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Invalid API key. Please add your OpenWeatherMap API key in the .env file.');
      } else if (err.response?.status === 404) {
        setError('Location not found. Please try another city.');
      } else {
        setError('Failed to fetch weather data. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  }, [unit]);

  const searchCity = useCallback(async (query) => {
    if (!query || query.length < 2) return [];
    try {
      const res = await axios.get(`${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`);
      return res.data.map(c => ({
        name: c.name,
        country: c.country,
        state: c.state,
        lat: c.lat,
        lon: c.lon,
        display: `${c.name}${c.state ? ', ' + c.state : ''}, ${c.country}`,
      }));
    } catch {
      return [];
    }
  }, []);

  const fetchByCoords = useCallback(async (lat, lon) => {
    await fetchWeather(lat, lon);
  }, [fetchWeather]);

  const toggleUnit = useCallback(() => {
    setUnit(u => u === 'metric' ? 'imperial' : 'metric');
  }, []);

  return {
    weather,
    forecast,
    loading,
    error,
    unit,
    fetchWeather,
    fetchByCoords,
    searchCity,
    toggleUnit,
    setError,
  };
};
