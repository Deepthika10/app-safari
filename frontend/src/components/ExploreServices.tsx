import React, { useState, useEffect } from 'react';
import TransportModal from './TransportModal';
import PlacesModal from './PlacesModal';
import FoodModal from './FoodModal';
import EventsModal from './EventsModal';
import WeatherModal from './WeatherModal';
import DestinationSelector from './DestinationSelector';

const ExploreServices: React.FC = () => {
  const [isEventsLoading, setIsEventsLoading] = useState(true);
  const [showDestinationSelector, setShowDestinationSelector] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string>('');
  const [currentService, setCurrentService] = useState<string>('');

  // Simulate loading state for Events card
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEventsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleServiceClick = (serviceId: string) => {
    setCurrentService(serviceId);
    setShowDestinationSelector(true);
  };

  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    setShowDestinationSelector(false);
    setActiveModal(currentService);
  };

  const services = [
    {
      id: 'transport',
      icon: '🚌',
      title: 'Transport',
      description: 'Find buses, trains, and auto fares for your journey',
      buttonColor: 'bg-blue-500 hover:bg-blue-600',
      buttonText: 'Find Routes'
    },
    {
      id: 'places',
      icon: '📍',
      title: 'Places',
      description: 'Discover popular attractions and hidden gems',
      buttonColor: 'bg-accent-green hover:bg-green-600',
      buttonText: 'Explore Places'
    },
    {
      id: 'food',
      icon: '🍽️',
      title: 'Food',
      description: 'Explore local restaurants and delicious cuisine',
      buttonColor: 'bg-accent-orange hover:bg-orange-600',
      buttonText: 'Find Food'
    },
    {
      id: 'events',
      icon: '🎉',
      title: 'Events',
      description: 'Discover ongoing events and festivals',
      buttonColor: 'bg-accent-purple hover:bg-purple-600',
      buttonText: 'Browse Events',
      isLoading: isEventsLoading
    },
    {
      id: 'weather',
      icon: '🌤️',
      title: 'Weather',
      description: 'Get current weather conditions and forecasts',
      buttonColor: 'bg-accent-teal hover:bg-teal-600',
      buttonText: 'Check Weather'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explore Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive travel information at your fingertips
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 hover:shadow-lg transition-shadow"
            >
              {/* Icon */}
              <div className="text-4xl mb-4 text-center">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-6 text-center">
                {service.description}
              </p>

              {/* CTA Button */}
              {service.isLoading ? (
                <div className="text-center text-gray-500 py-2">
                  <div className="animate-pulse">Loading...</div>
                </div>
              ) : (
                <button
                  onClick={() => handleServiceClick(service.id)}
                  className={`w-full ${service.buttonColor} text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 hover:scale-105 transform transition-transform`}
                >
                  {service.buttonText}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal Rendering */}
      {activeModal === 'transport' && (
        <TransportModal 
          isOpen={true}
          onClose={() => setActiveModal(null)} 
          destination={selectedDestination}
        />
      )}
      
      {activeModal === 'places' && (
        <PlacesModal 
          isOpen={true}
          onClose={() => setActiveModal(null)} 
          destination={selectedDestination}
        />
      )}
      
      {activeModal === 'food' && (
        <FoodModal 
          isOpen={true}
          onClose={() => setActiveModal(null)} 
          destination={selectedDestination}
        />
      )}
      
      {activeModal === 'events' && (
        <EventsModal 
          isOpen={true}
          onClose={() => setActiveModal(null)} 
          destination={selectedDestination}
        />
      )}
      
      {activeModal === 'weather' && (
        <WeatherModal 
          isOpen={true}
          onClose={() => setActiveModal(null)} 
          destination={selectedDestination}
        />
      )}

      {/* Destination Selector Modal */}
      {showDestinationSelector && (
        <DestinationSelector
          isOpen={true}
          onClose={() => setShowDestinationSelector(false)}
          onSelect={handleDestinationSelect}
          title="Select Destination"
        />
      )}

    </section>
  );
};

export default ExploreServices;