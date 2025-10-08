import React from 'react';
import { sampleFoodData } from '../data/sampleData';

interface FoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
}

const FoodModal: React.FC<FoodModalProps> = ({ isOpen, onClose, destination }) => {
  if (!isOpen) return null;

  const restaurants = (sampleFoodData as any)[destination] || [];

  const getPriceColor = (priceRange: string) => {
    switch(priceRange) {
      case '$': return 'text-green-600 bg-green-50';
      case '$$': return 'text-yellow-600 bg-yellow-50';
      case '$$$': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
        >
          ×
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍽️</span>
            <div>
              <h2 className="text-2xl font-bold">Food & Restaurants in {destination}</h2>
              <p className="text-orange-100">Discover delicious local cuisine and dining experiences</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {restaurants.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {restaurants.map((restaurant: any, index: number) => (
                <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="flex">
                    {/* Image */}
                    <div className="w-1/3 relative">
                      <img 
                        src={restaurant.image} 
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white rounded-full px-2 py-1 text-xs font-semibold flex items-center gap-1">
                        ⭐ {restaurant.rating}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="w-2/3 p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{restaurant.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getPriceColor(restaurant.priceRange)}`}>
                          {restaurant.priceRange}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                          {restaurant.type}
                        </span>
                        <span className="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {restaurant.cuisine}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {restaurant.description}
                      </p>

                      {/* Specialties */}
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties:</h4>
                        <div className="flex flex-wrap gap-1">
                          {restaurant.specialties.map((specialty: string, idx: number) => (
                            <span 
                              key={idx}
                              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium py-2 px-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 text-sm">
                          View Menu
                        </button>
                        <button className="px-3 py-2 border border-orange-300 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors text-sm">
                          📍
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No food data available</h3>
              <p className="text-gray-600">Restaurant information for {destination} is not available yet.</p>
            </div>
          )}

          {/* Cuisine Guide */}
          <div className="mt-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              👨‍🍳 Local Cuisine Guide for {destination}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <h4 className="font-semibold text-orange-600 mb-2">💰 Price Ranges</h4>
                <div className="space-y-1 text-gray-600">
                  <div>$ = Under $15</div>
                  <div>$$ = $15-40</div>
                  <div>$$$ = $40+</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <h4 className="font-semibold text-orange-600 mb-2">🕐 Best Times</h4>
                <div className="space-y-1 text-gray-600">
                  <div>Lunch: 12-2 PM</div>
                  <div>Dinner: 6-9 PM</div>
                  <div>Late Night: 9 PM+</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <h4 className="font-semibold text-orange-600 mb-2">📝 Tips</h4>
                <div className="space-y-1 text-gray-600">
                  <div>• Make reservations</div>
                  <div>• Try local specialties</div>
                  <div>• Ask for recommendations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodModal;