import React from 'react';
import { sampleEvents } from '../data/sampleData';

interface EventsModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
}

const EventsModal: React.FC<EventsModalProps> = ({ isOpen, onClose, destination }) => {
  if (!isOpen) return null;

  const events = (sampleEvents as any)[destination] || [];

  const getEventTypeColor = (type: string) => {
    switch(type.toLowerCase()) {
      case 'festival': return 'bg-pink-100 text-pink-600 border-pink-200';
      case 'convention': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'art event': return 'bg-purple-100 text-purple-600 border-purple-200';
      case 'fashion': return 'bg-indigo-100 text-indigo-600 border-indigo-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const getPriceColor = (price: string) => {
    if (price.toLowerCase() === 'free') return 'bg-green-100 text-green-600 border-green-200';
    if (price.toLowerCase().includes('invite')) return 'bg-yellow-100 text-yellow-600 border-yellow-200';
    return 'bg-orange-100 text-orange-600 border-orange-200';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
        >
          ×
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎉</span>
            <div>
              <h2 className="text-2xl font-bold">Events & Festivals in {destination}</h2>
              <p className="text-purple-100">Discover exciting events and cultural experiences</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {events.length > 0 ? (
            <div className="space-y-6">
              {events.map((event: any, index: number) => (
                <div key={index} className="bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="md:flex">
                    {/* Image */}
                    <div className="md:w-1/3 relative">
                      <img 
                        src={event.image} 
                        alt={event.name}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white rounded-lg px-3 py-1 text-sm font-semibold">
                        {event.date}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{event.name}</h3>
                        <div className="flex gap-2">
                          <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${getEventTypeColor(event.type)}`}>
                            {event.type}
                          </span>
                          <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${getPriceColor(event.price)}`}>
                            {event.price}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          📍 {event.location}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                        {event.description}
                      </p>

                      {/* Event Details Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-2xl mb-1">📅</div>
                          <div className="text-xs font-semibold text-gray-500">DATE</div>
                          <div className="text-sm text-gray-700">{event.date.split(' to ')[0]}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-1">📍</div>
                          <div className="text-xs font-semibold text-gray-500">LOCATION</div>
                          <div className="text-sm text-gray-700">{event.location}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-1">🎭</div>
                          <div className="text-xs font-semibold text-gray-500">TYPE</div>
                          <div className="text-sm text-gray-700">{event.type}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-1">💰</div>
                          <div className="text-xs font-semibold text-gray-500">PRICE</div>
                          <div className="text-sm text-gray-700">{event.price}</div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center gap-2">
                          <span>📋</span>
                          Event Details
                        </button>
                        <button className="flex-1 border border-purple-300 text-purple-600 font-medium py-3 px-4 rounded-lg hover:bg-purple-50 transition-colors flex items-center justify-center gap-2">
                          <span>🎟️</span>
                          Get Tickets
                        </button>
                        <button className="px-4 py-3 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                          🔗
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No events data available</h3>
              <p className="text-gray-600">Event information for {destination} is not available yet.</p>
            </div>
          )}

          {/* Event Categories */}
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              🗓️ Event Categories in {destination}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">🎭</div>
                <div className="text-sm font-semibold text-gray-700">Cultural</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">🎵</div>
                <div className="text-sm font-semibold text-gray-700">Music</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">🍷</div>
                <div className="text-sm font-semibold text-gray-700">Food & Drink</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-purple-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">🏃</div>
                <div className="text-sm font-semibold text-gray-700">Sports</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsModal;