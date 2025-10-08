import React from 'react';
import { sampleWeatherData } from '../data/sampleData';

interface WeatherModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
}

const WeatherModal: React.FC<WeatherModalProps> = ({ isOpen, onClose, destination }) => {
  if (!isOpen) return null;

  const weather = (sampleWeatherData as any)[destination];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
        >
          ×
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌤️</span>
            <div>
              <h2 className="text-2xl font-bold">Weather in {destination}</h2>
              <p className="text-cyan-100">Current conditions and forecast</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {weather ? (
            <>
              {/* Current Weather */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">{weather.current.icon}</span>
                  Current Weather
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      {weather.current.temperature}
                    </div>
                    <div className="text-sm text-gray-600">Temperature</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                      {weather.current.condition}
                    </div>
                    <div className="text-sm text-gray-600">Condition</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                    <div className="text-lg font-semibold text-gray-900 mb-1 flex items-center justify-center gap-1">
                      💧 {weather.current.humidity}
                    </div>
                    <div className="text-sm text-gray-600">Humidity</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                    <div className="text-lg font-semibold text-gray-900 mb-1 flex items-center justify-center gap-1">
                      💨 {weather.current.windSpeed}
                    </div>
                    <div className="text-sm text-gray-600">Wind Speed</div>
                  </div>
                </div>
              </div>

              {/* Forecast */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  📅 4-Day Forecast
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {weather.forecast.map((day: any, index: number) => (
                    <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-900 mb-2">
                          {day.day}
                        </div>
                        <div className="text-4xl mb-3">
                          {day.icon}
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                          {day.condition}
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-red-500">
                            {day.high}
                          </span>
                          <span className="text-gray-500">
                            {day.low}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weather Tips */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  ☀️ Weather Tips for {destination}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-yellow-200">
                    <h4 className="font-semibold text-yellow-600 mb-2 flex items-center gap-2">
                      👕 What to Pack
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Light layers for variable weather</li>
                      <li>• Waterproof jacket or umbrella</li>
                      <li>• Comfortable walking shoes</li>
                      <li>• Sunglasses and sunscreen</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-yellow-200">
                    <h4 className="font-semibold text-yellow-600 mb-2 flex items-center gap-2">
                      📱 Weather Apps
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• AccuWeather for detailed forecasts</li>
                      <li>• Weather Underground for hyperlocal data</li>
                      <li>• Local government weather services</li>
                      <li>• Radar apps for precipitation timing</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Weather Insights */}
              <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  🌡️ Climate Insights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🌡️</div>
                    <div className="font-semibold text-blue-600">Average Temp</div>
                    <div className="text-gray-600">
                      {destination === 'Tokyo' ? '15°C - 25°C' : 
                       destination === 'Paris' ? '8°C - 20°C' : '18°C - 28°C'}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🌧️</div>
                    <div className="font-semibold text-blue-600">Rainy Season</div>
                    <div className="text-gray-600">
                      {destination === 'Tokyo' ? 'June - July' : 
                       destination === 'Paris' ? 'October - January' : 'June - September'}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">☀️</div>
                    <div className="font-semibold text-blue-600">Best Months</div>
                    <div className="text-gray-600">
                      {destination === 'Tokyo' ? 'Mar-May, Sep-Nov' : 
                       destination === 'Paris' ? 'Apr-Jun, Sep-Oct' : 'Nov-Feb, Jun-Aug'}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🌤️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No weather data available</h3>
              <p className="text-gray-600">Weather information for {destination} is not available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherModal;