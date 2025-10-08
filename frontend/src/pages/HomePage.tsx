import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ExploreServices from '../components/ExploreServices';
import StatisticsSection from '../components/StatisticsSection';
import CallToActionSection from '../components/CallToActionSection';
// import TravelReportModal from '../components/TravelReportModal';
import { useAuth } from '../contexts/AuthContext';

const HomePage: React.FC = () => {
  // const [showReportModal, setShowReportModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  // const [searchSource, setSearchSource] = useState('');
  // const [searchDestination, setSearchDestination] = useState('');

  const { user, logout } = useAuth();

  const handleSearch = (source: string, destination: string) => {
    setIsLoading(true);
    setError(null);
    // setSearchSource(source);
    // setSearchDestination(destination);
    
    // Simulate loading for demonstration - temporarily disabled
    setTimeout(() => {
      setIsLoading(false);
      // setShowReportModal(true);
      console.log(`Search from ${source} to ${destination} - travel modal temporarily disabled`);
    }, 1500);
  };

  const handleLanguageChange = (languageCode: string) => {
    console.log('App: Language changing to:', languageCode); // Debug log
    setSelectedLanguage(languageCode);
  };

  return (
    <div className="page-container">
      {/* Enhanced Header with Authentication */}
      <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-indigo-600">
                City Safari
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">
                    Welcome, {user.firstName || user.username}!
                  </span>
                  <Link
                    to="/profile"
                    className="text-indigo-600 hover:text-indigo-500 font-medium"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={logout}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-gray-900 font-medium"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 font-medium"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <Header 
        onLanguageChange={handleLanguageChange}
        selectedLanguage={selectedLanguage}
      />
      <HeroSection onSearch={handleSearch} isLoading={isLoading} />
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-4 my-4 text-center">
          {error}
        </div>
      )}

      {/* Travel Report Modal - Temporarily disabled */}
      {/* <TravelReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        source={searchSource}
        destination={searchDestination}
      /> */}

      {/* Static Sections */}
      <FeaturesSection />
      <ExploreServices />
      <StatisticsSection />
      <CallToActionSection />

      {/* Footer */}
      <footer className="bg-gray-900/95 backdrop-blur-sm text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl font-bold mb-2">City Safari</h3>
          <p className="text-gray-400">Your ultimate travel companion</p>
          <p className="text-gray-500 text-sm mt-4">© 2025 City Safari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;