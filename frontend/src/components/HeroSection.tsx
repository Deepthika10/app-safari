import React, { useState } from 'react';

interface HeroSectionProps {
  onSearch: (source: string, destination: string) => void;
  isLoading?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch, isLoading = false }) => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (source.trim() && destination.trim()) {
      onSearch(source.trim(), destination.trim());
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          City Safari
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Discover amazing places across India
        </p>

        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-left text-gray-700 font-semibold mb-2">
                  From
                </label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Enter departure city"
                  className="w-full p-4 border border-gray-300 rounded-lg text-gray-800"
                  required
                />
              </div>
              <div>
                <label className="block text-left text-gray-700 font-semibold mb-2">
                  To
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination city"
                  className="w-full p-4 border border-gray-300 rounded-lg text-gray-800"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:bg-blue-700"
            >
              {isLoading ? 'Searching...' : 'Get Travel Report'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
