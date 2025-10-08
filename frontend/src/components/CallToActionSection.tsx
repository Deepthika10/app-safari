import React from 'react';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Explore?
        </h2>
        <p className="text-xl text-blue-100 mb-12">
          Start your journey with City Safari and discover amazing destinations
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Primary Button */}
          <button className="bg-white text-primary font-medium py-3 px-8 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <span>🚌</span>
            Find Transport
          </button>

          {/* Secondary Button */}
          <button className="border-2 border-white text-white font-medium py-3 px-8 rounded-lg hover:bg-white hover:text-primary transition-colors flex items-center justify-center gap-2">
            <span>📍</span>
            Explore Places
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;