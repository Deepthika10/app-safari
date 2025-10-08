import React, { useState } from 'react';
import { apiService } from '../services/api';
import { Weather as WeatherType } from '../types';

const Weather: React.FC = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;
    setIsLoading(true);
    setError(null);
    setWeather(null);
    try {
      const data = await apiService.getWeather(city.trim());
      setWeather(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Weather</h2>
      <form onSubmit={handleFetch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter city (e.g., Mumbai)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
          disabled={isLoading}
        >
          {isLoading ? 'Loading...' : 'Get Weather'}
        </button>
      </form>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      {weather && (
        <div className="border rounded p-4 bg-gray-50">
          <div className="text-lg font-semibold mb-1">{weather.condition}</div>
          <div className="text-4xl font-bold mb-2">{weather.temperature != null ? `${weather.temperature.toFixed(1)}°C` : '—'}</div>
          <div className="text-gray-700">{weather.description}</div>
          <div className="text-gray-600 mt-2">
            {weather.humidity != null && <span className="mr-4">Humidity: {weather.humidity}%</span>}
            {weather.windSpeed != null && <span>Wind: {weather.windSpeed} m/s</span>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
