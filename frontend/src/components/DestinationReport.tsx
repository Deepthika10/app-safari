import React, { useState } from 'react';
import { DestinationReport as DestinationReportType } from '../types';
import { apiService } from '../services/api';

interface DestinationReportProps {
  report: DestinationReportType;
  selectedLanguage?: string;
  isLoading?: boolean;
}

const DestinationReport: React.FC<DestinationReportProps> = ({ 
  report, 
  selectedLanguage: initialLanguage = 'en',
  isLoading = false 
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState(initialLanguage);
  const [translatedContent, setTranslatedContent] = useState<{[key: string]: string}>({});
  const [isTranslating, setIsTranslating] = useState(false);

  // Update selectedLanguage when prop changes and trigger translation
  React.useEffect(() => {
    console.log('DestinationReport: Language prop changed to:', initialLanguage); // Debug log
    if (initialLanguage !== selectedLanguage) {
      setSelectedLanguage(initialLanguage);
      if (initialLanguage !== 'en') {
        // Trigger translation for new language
        const translateContent = async () => {
          setIsTranslating(true);
          try {
            const contentToTranslate = [
              report.weather.description,
              ...report.places.map(p => p.description),
              ...report.food.map(f => f.description),
              ...report.events.map(e => e.description),
              ...report.transport.map(t => t.description),
            ];

            const translations: {[key: string]: string} = {};
            
            for (const content of contentToTranslate) {
              if (content) {
                try {
                  const response = await apiService.translateText({
                    text: content,
                    target: initialLanguage
                  });
                  translations[content] = response.translatedText;
                } catch (error) {
                  console.error('Translation error:', error);
                  translations[content] = content;
                }
              }
            }

            setTranslatedContent(translations);
          } catch (error) {
            console.error('Language change error:', error);
          } finally {
            setIsTranslating(false);
          }
        };
        translateContent();
      } else {
        setTranslatedContent({});
      }
    }
  }, [initialLanguage, selectedLanguage, report]);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
  ];

  const handleLanguageChange = async (languageCode: string) => {
    if (languageCode === 'en') {
      setSelectedLanguage(languageCode);
      setTranslatedContent({});
      return;
    }

    setIsTranslating(true);
    setSelectedLanguage(languageCode);

    try {
      // Translate key content
      const contentToTranslate = [
        report.weather.description,
        ...report.places.map(p => p.description),
        ...report.food.map(f => f.description),
        ...report.events.map(e => e.description),
        ...report.transport.map(t => t.description),
      ];

      const translations: {[key: string]: string} = {};
      
      for (const content of contentToTranslate) {
        if (content) {
          try {
            const response = await apiService.translateText({
              text: content,
              target: languageCode
            });
            translations[content] = response.translatedText;
          } catch (error) {
            console.error('Translation error:', error);
            translations[content] = content; // Fallback to original text
          }
        }
      }

      setTranslatedContent(translations);
    } catch (error) {
      console.error('Language change error:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  const getTranslatedText = (originalText: string) => {
    if (selectedLanguage === 'en') return originalText;
    return translatedContent[originalText] || originalText;
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Destination Report: {report.source} → {report.destination}
          </h2>
          
          {/* Language Selector */}
          <div className="flex justify-center items-center gap-3 mb-8">
            <span className="text-gray-600">🌐 Language:</span>
            <select
              value={selectedLanguage}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={isTranslating}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            {isTranslating && (
              <div className="text-sm text-gray-500">Translating...</div>
            )}
          </div>
        </div>

        {/* Report Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Transport */}
          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              🚌 Transport Options
            </h3>
            <div className="space-y-4">
              {report.transport.map((transport, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{transport.provider}</h4>
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {transport.type}
                    </span>
                  </div>
                  {transport.route && (
                    <p className="text-sm text-gray-600 mb-1">Route: {transport.route}</p>
                  )}
                  {transport.fare && (
                    <p className="text-sm text-gray-600 mb-1">Fare: ₹{transport.fare}</p>
                  )}
                  {transport.duration && (
                    <p className="text-sm text-gray-600 mb-1">Duration: {transport.duration}</p>
                  )}
                  <p className="text-gray-700">{getTranslatedText(transport.description ?? '')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Weather */}
          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              🌤️ Weather
            </h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {report.weather.temperature}°C
              </div>
              <div className="text-lg text-gray-700 mb-2">
                {report.weather.condition}
              </div>
              {report.weather.humidity && (
                <p className="text-sm text-gray-600">Humidity: {report.weather.humidity}%</p>
              )}
              {report.weather.windSpeed && (
                <p className="text-sm text-gray-600">Wind: {report.weather.windSpeed} km/h</p>
              )}
              <p className="text-gray-700 mt-3">{getTranslatedText(report.weather.description ?? '')}</p>
            </div>
          </div>

          {/* Places */}
          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              📍 Popular Places
            </h3>
            <div className="space-y-4">
              {report.places.map((place, index) => (
                <div key={index} className="border-l-4 border-accent-green pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{place.name}</h4>
                    {place.rating && (
                      <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        ⭐ {place.rating}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{place.type}</p>
                  {place.location && (
                    <p className="text-sm text-gray-600 mb-1">📍 {place.location}</p>
                  )}
                  <p className="text-gray-700">{getTranslatedText(place.description ?? '')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Food */}
          <div className="bg-white rounded-2xl p-6 shadow-card">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              🍽️ Food & Restaurants
            </h3>
            <div className="space-y-4">
              {report.food.map((restaurant, index) => (
                <div key={index} className="border-l-4 border-accent-orange pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{restaurant.name}</h4>
                    {restaurant.rating && (
                      <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        ⭐ {restaurant.rating}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Cuisine: {restaurant.cuisine}</p>
                  {restaurant.priceRange && (
                    <p className="text-sm text-gray-600 mb-1">Price: {restaurant.priceRange}</p>
                  )}
                  {restaurant.location && (
                    <p className="text-sm text-gray-600 mb-1">📍 {restaurant.location}</p>
                  )}
                  <p className="text-gray-700">{getTranslatedText(restaurant.description || '')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div className="bg-white rounded-2xl p-6 shadow-card lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              🎉 Upcoming Events
              {isLoading && (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent ml-2"></div>
              )}
            </h3>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4">
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.events.length > 0 ? (
                  report.events.map((event, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-900">{event.title}</h4>
                        <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">
                          {event.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">📅 {event.date}</p>
                      {event.venue && (
                        <p className="text-sm text-gray-600 mb-1">📍 {event.venue}</p>
                      )}
                      {event.price && (
                        <p className="text-sm text-gray-600 mb-1">💰 {event.price}</p>
                      )}
                      <p className="text-gray-700">{getTranslatedText(event.description ?? '')}</p>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-8 text-gray-500">
                    <span className="text-4xl mb-2 block">🎭</span>
                    No events found for this destination.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationReport;