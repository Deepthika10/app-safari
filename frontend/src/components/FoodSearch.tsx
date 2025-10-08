import React, { useState } from 'react';
import { apiService } from '../services/api';
import { Restaurant } from '../types';

const FoodSearch: React.FC = () => {
  const [latitude, setLatitude] = useState<string>('19.0760'); // Default to Mumbai
  const [longitude, setLongitude] = useState<string>('72.8777');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [apiLimitReached, setApiLimitReached] = useState<boolean>(false);

  // Load sample Indian restaurant data on component mount
  React.useEffect(() => {
    const loadInitialData = async () => {
      try {
        const sampleData = await apiService.getRestaurants(19.0760, 72.8777); // Mumbai coordinates
        setRestaurants(sampleData);
        setApiLimitReached(true); // Show sample data notice
      } catch (error) {
        console.log('Could not load initial sample Indian restaurant data');
      }
    };
    
    loadInitialData();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude.toString());
          setLongitude(position.coords.longitude.toString());
          setLoading(false);
        },
        (error) => {
          setError('Failed to get current location');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by this browser');
    }
  };

  const handleSearch = async () => {
    if (!latitude || !longitude) {
      setError('Please enter both latitude and longitude');
      return;
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lng)) {
      setError('Please enter valid numbers for latitude and longitude');
      return;
    }

    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setError('Please enter valid coordinates (lat: -90 to 90, lng: -180 to 180)');
      return;
    }

    setLoading(true);
    setError('');
    setApiLimitReached(false);

    try {
      const results = await apiService.getRestaurants(lat, lng);
      setRestaurants(results);
      
      // Check if results look like fallback data (indication of API limit)
      if (results.length > 0 && results[0].name?.includes('Local Restaurant')) {
        setApiLimitReached(true);
      }
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setError('Failed to fetch restaurants. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDistance = (distance?: number): string => {
    if (!distance) return 'Unknown distance';
    return distance < 1 
      ? `${Math.round(distance * 1000)}m` 
      : `${distance.toFixed(1)}km`;
  };

  const formatRating = (rating?: number): string => {
    if (!rating) return 'No rating';
    return `⭐ ${rating.toFixed(1)}`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🍴 Food & Restaurant Finder
        </h1>
        <p className="text-gray-600">
          Discover amazing restaurants near any location using coordinates
        </p>
      </div>

      {/* Sample Data Notice */}
      {apiLimitReached && (
        <div className="mb-6 bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm">
                🍛 Showing sample Indian restaurant data for this location. Search with coordinates to find authentic Indian restaurants nearby!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search Form */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mb-8">
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-2">
              Latitude
            </label>
            <input
              type="number"
              id="latitude"
              step="any"
              placeholder="e.g., 40.7128"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-2">
              Longitude
            </label>
            <input
              type="number"
              id="longitude"
              step="any"
              placeholder="e.g., -74.0060"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={getCurrentLocation}
              disabled={loading}
              className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200 text-sm"
            >
              📍 Current Location
            </button>
            <button
              onClick={handleSearch}
              disabled={loading || !latitude || !longitude}
              className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200 font-medium"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Loading...
                </div>
              ) : (
                'Find Restaurants'
              )}
            </button>
          </div>
        </div>
        
        {error && (
          <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
      </div>

      {/* Quick Location Buttons */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-3">Quick Indian locations:</p>
        <div className="flex flex-wrap gap-2">
          {[
            { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
            { name: 'Delhi', lat: 28.6139, lng: 77.2090 },
            { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
            { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
            { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
            { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
            { name: 'Pune', lat: 18.5204, lng: 73.8567 },
            { name: 'Jaipur', lat: 26.9124, lng: 75.7873 },
            { name: 'Goa', lat: 15.2993, lng: 74.1240 }
          ].map((location) => (
            <button
              key={location.name}
              onClick={() => {
                setLatitude(location.lat.toString());
                setLongitude(location.lng.toString());
              }}
              className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded-full transition duration-200"
            >
              {location.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {restaurants.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {apiLimitReached ? '🍽️ Popular Restaurants Nearby' : `Found ${restaurants.length} restaurant${restaurants.length !== 1 ? 's' : ''}`}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition duration-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                      {restaurant.name}
                    </h3>
                    <span className="text-sm text-gray-500 whitespace-nowrap ml-2">
                      {formatDistance(restaurant.distance)}
                    </span>
                  </div>
                  
                  {restaurant.address && (
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                      📍 {restaurant.address}
                    </p>
                  )}
                  
                  <div className="flex justify-between items-center mb-3">
                    {restaurant.category && (
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {restaurant.category}
                      </span>
                    )}
                    {restaurant.rating && (
                      <span className="text-yellow-500 text-sm font-medium">
                        {formatRating(restaurant.rating)}
                      </span>
                    )}
                  </div>
                  
                  {restaurant.cuisine && restaurant.cuisine !== restaurant.category && (
                    <p className="text-gray-500 text-sm mb-2">
                      🍽️ {restaurant.cuisine}
                    </p>
                  )}
                  
                  {restaurant.priceRange && (
                    <p className="text-green-600 text-sm font-medium">
                      💰 {restaurant.priceRange}
                    </p>
                  )}
                  
                  {restaurant.description && (
                    <p className="text-gray-600 text-sm mt-3 line-clamp-3">
                      {restaurant.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && restaurants.length === 0 && latitude && longitude && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-medium text-gray-700 mb-2">No restaurants found</h3>
          <p className="text-gray-500">
            Try searching in a different location or check your coordinates.
          </p>
        </div>
      )}
    </div>
  );
};

export default FoodSearch;