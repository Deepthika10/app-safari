import React, { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  activeTab?: string;
  onLanguageChange?: (languageCode: string) => void;
  selectedLanguage?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  activeTab = 'Home', 
  onLanguageChange,
  selectedLanguage = 'en' 
}) => {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  ];

  const currentLanguage = languages.find(lang => lang.code === selectedLanguage) || languages[0];

  const handleLanguageSelect = (languageCode: string) => {
    console.log('Header: Language selected:', languageCode); // Debug log
    setIsLanguageDropdownOpen(false);
    if (onLanguageChange) {
      console.log('Header: Calling onLanguageChange with:', languageCode); // Debug log
      onLanguageChange(languageCode);
    } else {
      console.log('Header: onLanguageChange is not provided'); // Debug log
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary">City Safari</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {[
                { name: 'Home', icon: '🏠', href: '/' },
                { name: 'Restaurants', icon: '🍴', href: '/restaurants' },
                { name: 'About', icon: 'ℹ️', href: '#' },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
                    activeTab === item.name
                      ? 'bg-blue-100 text-primary'
                      : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                  }`}
                  aria-current={activeTab === item.name ? 'page' : undefined}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </a>
              ))}
              
              {/* Language Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    console.log('Language button clicked'); // Debug log
                    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
                  }}
                  className="px-3 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors text-gray-600 hover:text-primary hover:bg-gray-50"
                >
                  <span>{currentLanguage.flag}</span>
                  {currentLanguage.name}
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isLanguageDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1">
                      {languages.map((language) => (
                        <button
                          key={language.code}
                          onClick={() => {
                            console.log('Language option clicked:', language.code); // Debug log
                            handleLanguageSelect(language.code);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
                            selectedLanguage === language.code
                              ? 'bg-blue-50 text-primary'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{language.flag}</span>
                          {language.name}
                          {selectedLanguage === language.code && (
                            <span className="ml-auto text-primary">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;