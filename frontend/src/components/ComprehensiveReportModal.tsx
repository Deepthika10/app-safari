import React from 'react';

interface ComprehensiveReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  source: string;
  destination: string;
}

const ComprehensiveReportModal: React.FC<ComprehensiveReportModalProps> = ({
  isOpen,
  onClose,
  source,
  destination
}) => {
  if (!isOpen) return null;

  // Helper function to extract city name from full location string
  const getFirstPlace = (location: string) => {
    if (!location) return '';
    const parts = location.split(',');
    return parts[0].trim();
  };

  const sourceCity = getFirstPlace(source);
  const destinationCity = getFirstPlace(destination);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-7xl w-full max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Complete Travel Report</h2>
            <p className="text-blue-100">{source} → {destination}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Quick Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">1,154 km</div>
              <div className="text-sm text-blue-800">Total Distance</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <div className="text-2xl font-bold text-green-600">16-24 hrs</div>
              <div className="text-sm text-green-800">Travel Time</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">₹500-12K</div>
              <div className="text-sm text-purple-800">Price Range</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center border border-orange-200">
              <div className="text-2xl font-bold text-orange-600">5 Options</div>
              <div className="text-sm text-orange-800">Transport Modes</div>
            </div>
          </div>

          {/* Transport Options */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">🚌</span>
              Transportation Options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Flight */}
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-blue-600">✈️ Flight</span>
                  <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Fastest</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">2 hours 30 minutes</p>
                <p className="font-bold text-lg">₹4,500 - ₹12,000</p>
                <p className="text-xs text-gray-500">Multiple airlines available</p>
              </div>

              {/* Train */}
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-green-600">🚄 Train</span>
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">Comfortable</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">16-20 hours</p>
                <p className="font-bold text-lg">₹800 - ₹3,500</p>
                <p className="text-xs text-gray-500">AC & Non-AC options</p>
              </div>

              {/* Bus */}
              <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-orange-600">🚌 Bus</span>
                  <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Budget</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">18-24 hours</p>
                <p className="font-bold text-lg">₹500 - ₹2,000</p>
                <p className="text-xs text-gray-500">Sleeper & Volvo available</p>
              </div>
            </div>
          </section>

          {/* Places to Visit */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">🏛️</span>
              Places to Visit
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Source City */}
              <div>
                <h4 className="font-semibold text-lg text-blue-600 mb-4">In {sourceCity}</h4>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🕌</span>
                    <div>
                      <p className="font-semibold">Gateway of India</p>
                      <p className="text-sm text-gray-600">Historic monument and popular tourist spot</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🏖️</span>
                    <div>
                      <p className="font-semibold">Marine Drive</p>
                      <p className="text-sm text-gray-600">Beautiful seaside promenade</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🎭</span>
                    <div>
                      <p className="font-semibold">Bollywood Studios</p>
                      <p className="text-sm text-gray-600">Film industry hub tours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Destination City */}
              <div>
                <h4 className="font-semibold text-lg text-purple-600 mb-4">In {destinationCity}</h4>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🏛️</span>
                    <div>
                      <p className="font-semibold">India Gate</p>
                      <p className="text-sm text-gray-600">War memorial and iconic landmark</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🕌</span>
                    <div>
                      <p className="font-semibold">Red Fort</p>
                      <p className="text-sm text-gray-600">UNESCO World Heritage Site</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-2xl mr-3">🛕</span>
                    <div>
                      <p className="font-semibold">Lotus Temple</p>
                      <p className="text-sm text-gray-600">Architectural marvel and meditation center</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Food & Cuisine */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">🍛</span>
              Local Cuisine & Food
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                <span className="text-3xl mb-2 block">🥘</span>
                <p className="font-semibold">Butter Chicken</p>
                <p className="text-sm text-gray-600">₹300-500</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <span className="text-3xl mb-2 block">🍜</span>
                <p className="font-semibold">Chole Bhature</p>
                <p className="text-sm text-gray-600">₹150-250</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <span className="text-3xl mb-2 block">🌮</span>
                <p className="font-semibold">Vada Pav</p>
                <p className="text-sm text-gray-600">₹20-50</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <span className="text-3xl mb-2 block">🍰</span>
                <p className="font-semibold">Kulfi</p>
                <p className="text-sm text-gray-600">₹50-100</p>
              </div>
            </div>
          </section>

          {/* Events & Activities */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-yellow-100 p-2 rounded-lg mr-3">🎪</span>
              Events & Activities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-purple-600 mb-2">🎭 Cultural Festival</h4>
                <p className="text-sm text-gray-600 mb-2">Date: October 15-20, 2025</p>
                <p className="text-sm">Experience traditional dance, music, and local arts. Free entry with cultural performances throughout the day.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold text-green-600 mb-2">🍜 Food Festival</h4>
                <p className="text-sm text-gray-600 mb-2">Date: October 25-30, 2025</p>
                <p className="text-sm">Taste authentic local cuisines from different regions. Entry: ₹200 per person.</p>
              </div>
            </div>
          </section>

          {/* Weather Information */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">🌤️</span>
              Weather Forecast
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-600 mb-4">{sourceCity}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span>Temperature</span>
                    <span className="font-semibold">25°C - 32°C</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span>Condition</span>
                    <span className="font-semibold">Partly Cloudy</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span>Humidity</span>
                    <span className="font-semibold">68%</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-purple-600 mb-4">{destinationCity}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span>Temperature</span>
                    <span className="font-semibold">22°C - 28°C</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span>Condition</span>
                    <span className="font-semibold">Clear Sky</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span>Humidity</span>
                    <span className="font-semibold">55%</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Route Visualization */}
          <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">🗺️</span>
              Route Visualization
            </h3>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <div className="flex items-center justify-center space-x-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2">
                    A
                  </div>
                  <p className="font-semibold text-blue-600">{sourceCity}</p>
                </div>
                <div className="flex-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 relative">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-gray-300 rounded-full w-8 h-8 flex items-center justify-center">
                    ✈️
                  </div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2">
                    B
                  </div>
                  <p className="font-semibold text-purple-600">{destinationCity}</p>
                </div>
              </div>
              <p className="text-gray-600 mt-4">Interactive map integration available in full version</p>
            </div>
          </section>

          {/* Travel Tips */}
          <section className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">💡</span>
              Travel Tips & Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Book flights 2-3 weeks in advance for better deals</span>
                </p>
                <p className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Carry valid ID proof for all bookings</span>
                </p>
                <p className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Download offline maps for navigation</span>
                </p>
              </div>
              <div className="space-y-2">
                <p className="flex items-start">
                  <span className="text-blue-600 mr-2">ℹ️</span>
                  <span className="text-sm">Local language: Hindi, English widely spoken</span>
                </p>
                <p className="flex items-start">
                  <span className="text-blue-600 mr-2">ℹ️</span>
                  <span className="text-sm">Currency: Indian Rupee (₹)</span>
                </p>
                <p className="flex items-start">
                  <span className="text-blue-600 mr-2">ℹ️</span>
                  <span className="text-sm">Best time to visit: October to March</span>
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 rounded-b-xl text-center border-t">
          <p className="text-gray-600 text-sm">
            This is a comprehensive travel report generated by City Safari. 
            For real-time updates and bookings, please check with respective service providers.
          </p>
          <button
            onClick={onClose}
            className="mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComprehensiveReportModal;