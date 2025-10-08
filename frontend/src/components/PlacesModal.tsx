import React from 'react';
import { samplePlaces } from '../data/sampleData';

interface PlacesModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
}

const PlacesModal: React.FC<PlacesModalProps> = ({ isOpen, onClose, destination }) => {
  if (!isOpen) return null;

  const places = (samplePlaces as any)[destination] || [];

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
        <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📍</span>
            <div>
              <h2 className="text-2xl font-bold">Places to Visit in {destination}</h2>
              <p className="text-green-100">Discover amazing attractions and hidden gems</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {places.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {places.map((place: any, index: number) => (
                <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={place.image} 
                      alt={place.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
                      {place.category}
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black bg-opacity-60 text-white rounded-full px-3 py-1 text-sm font-semibold flex items-center gap-1">
                      ⭐ {place.rating}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{place.name}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {place.type}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {place.description}
                    </p>

                    {/* Action Button */}
                    <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-medium py-2 px-4 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all duration-200 flex items-center justify-center gap-2">
                      Learn More
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No places data available</h3>
              <p className="text-gray-600">Places information for {destination} is not available yet.</p>
            </div>
          )}

          {/* Categories Filter */}
          <div className="mt-8 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              🏛️ Popular Categories in {destination}
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Cultural', 'Urban', 'Attraction', 'Landmark', 'Religious', 'Museum'].map((category) => (
                <span 
                  key={category}
                  className="bg-white border border-green-200 text-green-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-100 cursor-pointer transition-colors"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacesModal;