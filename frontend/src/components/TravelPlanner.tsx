import React, { useState } from 'react';
import { popularPlaces, generateTravelReport, TravelPlace, RouteDetails } from '../data/routeData';
import RouteMap from './RouteMap';

interface TravelPlannerProps {
  isOpen: boolean;
  onClose: () => void;
}

const TravelPlanner: React.FC<TravelPlannerProps> = ({ isOpen, onClose }) => {
  const [selectedFrom, setSelectedFrom] = useState<TravelPlace | null>(null);
  const [selectedTo, setSelectedTo] = useState<TravelPlace | null>(null);
  const [travelReport, setTravelReport] = useState<any>(null);
  const [showReport, setShowReport] = useState(false);

  const handleSearch = () => {
    if (selectedFrom && selectedTo) {
      const report = generateTravelReport(selectedFrom.id, selectedTo.id);
      setTravelReport(report);
      setShowReport(true);
    }
  };

  const resetSearch = () => {
    setSelectedFrom(null);
    setSelectedTo(null);
    setTravelReport(null);
    setShowReport(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-800">🗺️ Route Planner</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {!showReport ? (
            // Place Selection Interface
            <div className="space-y-6">
              {/* Source Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">📍 Select Starting Point</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {popularPlaces.map((place) => (
                    <div
                      key={place.id}
                      onClick={() => setSelectedFrom(place)}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                        selectedFrom?.id === place.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={place.image}
                          alt={place.name}
                          className="w-16 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm text-gray-800">{place.name}</h4>
                          <p className="text-xs text-gray-600">{place.city}, {place.state}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                              {place.type}
                            </span>
                            <span className="text-xs text-yellow-600">⭐ {place.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Destination Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">🎯 Select Destination</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {popularPlaces.filter(place => place.id !== selectedFrom?.id).map((place) => (
                    <div
                      key={place.id}
                      onClick={() => setSelectedTo(place)}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                        selectedTo?.id === place.id
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:border-red-300 hover:bg-red-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={place.image}
                          alt={place.name}
                          className="w-16 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm text-gray-800">{place.name}</h4>
                          <p className="text-xs text-gray-600">{place.city}, {place.state}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                              {place.type}
                            </span>
                            <span className="text-xs text-yellow-600">⭐ {place.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Search Button */}
              <div className="text-center">
                <button
                  onClick={handleSearch}
                  disabled={!selectedFrom || !selectedTo}
                  className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
                    selectedFrom && selectedTo
                      ? 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  🔍 Find Best Routes
                </button>
              </div>

              {/* Selected Summary */}
              {(selectedFrom || selectedTo) && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Selected Route:</h4>
                  <div className="flex items-center gap-4 text-sm">
                    <span className={selectedFrom ? 'text-green-700' : 'text-gray-400'}>
                      📍 {selectedFrom ? `${selectedFrom.name}, ${selectedFrom.city}` : 'Select starting point'}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className={selectedTo ? 'text-red-700' : 'text-gray-400'}>
                      🎯 {selectedTo ? `${selectedTo.name}, ${selectedTo.city}` : 'Select destination'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Travel Report Display
            travelReport && (
              <div className="space-y-6">
                {/* Back Button */}
                <button
                  onClick={resetSearch}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                >
                  ← Back to Search
                </button>

                {/* Route Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    🛣️ {travelReport.route.from.name} → {travelReport.route.to.name}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{travelReport.summary.totalDistance}</div>
                      <div className="text-sm text-gray-600">Distance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{travelReport.summary.estimatedTime}</div>
                      <div className="text-sm text-gray-600">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{travelReport.summary.costRange}</div>
                      <div className="text-sm text-gray-600">Cost Range</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-600">{travelReport.summary.recommendedMode.icon}</div>
                      <div className="text-sm text-gray-600">Best Mode</div>
                    </div>
                  </div>
                </div>

                {/* Visual Map */}
                <RouteMap 
                  fromPlace={travelReport.route.from}
                  toPlace={travelReport.route.to}
                  routeDetails={travelReport.route.details}
                />

                {/* Transport Options */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">🚀 Available Transport Options</h4>
                  <div className="space-y-4">
                    {travelReport.route.details.transportOptions.map((option: any, index: number) => (
                      <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{option.icon}</span>
                            <div>
                              <h5 className="font-semibold text-gray-800">{option.mode}</h5>
                              <p className="text-sm text-gray-600">{option.provider}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg text-blue-600">{option.cost}</div>
                            <div className="text-sm text-gray-600">{option.duration}</div>
                          </div>
                        </div>

                        {/* Timings */}
                        <div className="mb-3">
                          <h6 className="text-sm font-semibold text-gray-700 mb-2">⏰ Available Timings</h6>
                          <div className="flex flex-wrap gap-2">
                            {option.timings.slice(0, 6).map((timing: string, i: number) => (
                              <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                {timing}
                              </span>
                            ))}
                            {option.timings.length > 6 && (
                              <span className="text-xs text-gray-500 px-2 py-1">
                                +{option.timings.length - 6} more
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            Frequency: {option.frequency}
                          </div>
                        </div>

                        {/* Features */}
                        <div>
                          <h6 className="text-sm font-semibold text-gray-700 mb-2">✨ Features</h6>
                          <div className="flex flex-wrap gap-1">
                            {option.features.map((feature: string, i: number) => (
                              <span key={i} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <h5 className="font-semibold text-green-800 mb-2">⚡ Fastest Route</h5>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{travelReport.recommendations.fastestOption.icon}</span>
                      <span className="font-medium">{travelReport.recommendations.fastestOption.mode}</span>
                    </div>
                    <div className="text-sm text-green-700">
                      {travelReport.recommendations.fastestOption.duration} • {travelReport.recommendations.fastestOption.cost}
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h5 className="font-semibold text-blue-800 mb-2">💰 Cheapest Route</h5>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{travelReport.recommendations.cheapestOption.icon}</span>
                      <span className="font-medium">{travelReport.recommendations.cheapestOption.mode}</span>
                    </div>
                    <div className="text-sm text-blue-700">
                      {travelReport.recommendations.cheapestOption.duration} • {travelReport.recommendations.cheapestOption.cost}
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                    <h5 className="font-semibold text-purple-800 mb-2">🛋️ Most Comfortable</h5>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{travelReport.recommendations.comfortableOption.icon}</span>
                      <span className="font-medium">{travelReport.recommendations.comfortableOption.mode}</span>
                    </div>
                    <div className="text-sm text-purple-700">
                      {travelReport.recommendations.comfortableOption.duration} • {travelReport.recommendations.comfortableOption.cost}
                    </div>
                  </div>
                </div>

                {/* Travel Tips */}
                <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                  <h5 className="font-semibold text-yellow-800 mb-3">💡 Travel Tips & Information</h5>
                  <div className="space-y-2">
                    {travelReport.tips.map((tip: string, index: number) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-yellow-800">
                        <span className="text-yellow-600 mt-0.5">•</span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelPlanner;