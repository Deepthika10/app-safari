import React from 'react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Real-time Information',
      description: 'Get up-to-date information about transport, weather, and events',
      color: 'text-accent-orange'
    },
    {
      icon: '🎯',
      title: 'Comprehensive Reports',
      description: 'All-in-one destination reports covering every aspect of your trip',
      color: 'text-accent-green'
    },
    {
      icon: '🌐',
      title: 'Multi-language Support',
      description: 'Information available in multiple languages for easy understanding',
      color: 'text-accent-purple'
    }
  ];

  const offerings = [
    'Live transport schedules and fares',
    'Popular attractions and hidden gems',
    'Local restaurants and cuisine',
    'Upcoming events and festivals',
    'Current weather conditions'
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Features */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Why Choose City Safari?
            </h2>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Offerings Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              What We Offer
            </h3>
            <ul className="space-y-3">
              {offerings.map((offering, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{offering}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;