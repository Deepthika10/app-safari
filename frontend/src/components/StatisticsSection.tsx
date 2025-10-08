import React from 'react';

const StatisticsSection: React.FC = () => {
  const stats = [
    {
      icon: '🏙️',
      value: '500+',
      label: 'Cities Covered',
      color: 'text-blue-500'
    },
    {
      icon: '🚌',
      value: '10K+',
      label: 'Transport Routes',
      color: 'text-accent-green'
    },
    {
      icon: '📍',
      value: '25K+',
      label: 'Places Discovered',
      color: 'text-accent-orange'
    },
    {
      icon: '👥',
      value: '100K+',
      label: 'Happy Travelers',
      color: 'text-accent-purple'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
            >
              {/* Icon */}
              <div className={`text-4xl mb-3 ${stat.color}`}>
                {stat.icon}
              </div>

              {/* Value */}
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;