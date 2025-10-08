// Sample data for City Safari application
export const sampleDestinations = [
  {
    id: '1',
    name: 'Mumbai',
    country: 'India',
    description: 'The financial capital of India, known for Bollywood and street food',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=600&fit=crop',
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: '2',
    name: 'Delhi',
    country: 'India',
    description: 'The capital city rich in history, politics and Mughal architecture',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: '3',
    name: 'Bangalore',
    country: 'India',
    description: 'Silicon Valley of India with pleasant climate and IT parks',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop',
    coordinates: { lat: 12.9716, lng: 77.5946 }
  },
  {
    id: '4',
    name: 'Chennai',
    country: 'India',
    description: 'Cultural capital of South India with beautiful beaches and temples',
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
    coordinates: { lat: 13.0827, lng: 80.2707 }
  }
];

export const sampleTransportData = {
  'Mumbai': [
    {
      type: 'Local Train',
      route: 'Western/Central/Harbour Line',
      fare: '₹5-15',
      duration: '45-90 min',
      frequency: 'Every 3-5 min',
      icon: '🚆'
    },
    {
      type: 'Metro',
      route: 'Line 1, 2A, 7',
      fare: '₹10-60',
      duration: '20-45 min',
      frequency: 'Every 4-8 min',
      icon: '🚇'
    },
    {
      type: 'BEST Bus',
      route: 'City Bus Network',
      fare: '₹8-25',
      duration: '30-60 min',
      frequency: 'Every 10-20 min',
      icon: '🚌'
    },
    {
      type: 'Taxi/Auto',
      route: 'Door to Door',
      fare: '₹15-150',
      duration: '20-60 min',
      frequency: 'On-demand',
      icon: '🚕'
    }
  ],
  'Delhi': [
    {
      type: 'Delhi Metro',
      route: 'Red/Blue/Yellow/Green Lines',
      fare: '₹10-60',
      duration: '30-60 min',
      frequency: 'Every 2-5 min',
      icon: '🚇'
    },
    {
      type: 'DTC Bus',
      route: 'City Bus Routes',
      fare: '₹10-25',
      duration: '45-90 min',
      frequency: 'Every 10-15 min',
      icon: '🚌'
    },
    {
      type: 'Auto Rickshaw',
      route: 'Local Transport',
      fare: '₹20-100',
      duration: '15-45 min',
      frequency: 'On-demand',
      icon: '🛺'
    },
    {
      type: 'Ola/Uber',
      route: 'App-based Cab',
      fare: '₹50-300',
      duration: '20-50 min',
      frequency: 'On-demand',
      icon: '🚕'
    }
  ],
  'Bangalore': [
    {
      type: 'Namma Metro',
      route: 'Purple/Green Line',
      fare: '₹10-60',
      duration: '25-50 min',
      frequency: 'Every 5-10 min',
      icon: '🚇'
    },
    {
      type: 'BMTC Bus',
      route: 'Volvo/City Bus',
      fare: '₹8-50',
      duration: '30-75 min',
      frequency: 'Every 10-20 min',
      icon: '🚌'
    },
    {
      type: 'Auto Rickshaw',
      route: 'Local Transport',
      fare: '₹15-80',
      duration: '20-40 min',
      frequency: 'On-demand',
      icon: '🛺'
    }
  ],
  'Chennai': [
    {
      type: 'Chennai Metro',
      route: 'Blue/Green Line',
      fare: '₹10-50',
      duration: '20-45 min',
      frequency: 'Every 5-8 min',
      icon: '🚇'
    },
    {
      type: 'MTC Bus',
      route: 'City Bus Network',
      fare: '₹5-30',
      duration: '30-60 min',
      frequency: 'Every 8-15 min',
      icon: '🚌'
    },
    {
      type: 'Auto Rickshaw',
      route: 'Local Transport',
      fare: '₹20-100',
      duration: '15-40 min',
      frequency: 'On-demand',
      icon: '�'
    }
  ]
};

export const samplePlaces = {
  'Mumbai': [
    {
      name: 'Gateway of India',
      type: 'Monument',
      rating: 4.8,
      description: 'Iconic arch monument overlooking Arabian Sea',
      image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop',
      category: 'Historical'
    },
    {
      name: 'Marine Drive',
      type: 'Promenade',
      rating: 4.6,
      description: 'Famous seaface boulevard known as Queen\'s Necklace',
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop',
      category: 'Scenic'
    },
    {
      name: 'Chhatrapati Shivaji Terminus',
      type: 'Railway Station',
      rating: 4.7,
      description: 'UNESCO World Heritage Victorian Gothic architecture',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      category: 'Architecture'
    }
  ],
  'Delhi': [
    {
      name: 'Red Fort',
      type: 'Fort',
      rating: 4.9,
      description: 'Iconic Mughal fort and UNESCO World Heritage Site',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
      category: 'Historical'
    },
    {
      name: 'India Gate',
      type: 'War Memorial',
      rating: 4.8,
      description: 'War memorial dedicated to Indian soldiers',
      image: 'https://images.unsplash.com/photo-1597149738851-a4103d225cbe?w=400&h=300&fit=crop',
      category: 'Monument'
    },
    {
      name: 'Lotus Temple',
      type: 'Temple',
      rating: 4.7,
      description: 'Baha\'i House of Worship with lotus-shaped architecture',
      image: 'https://images.unsplash.com/photo-1588416936971-ac1473295067?w=400&h=300&fit=crop',
      category: 'Religious'
    }
  ],
  'Bangalore': [
    {
      name: 'Bangalore Palace',
      type: 'Palace',
      rating: 4.8,
      description: 'Tudor-style architecture palace built in 1887',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
      category: 'Historical'
    },
    {
      name: 'Lalbagh Botanical Garden',
      type: 'Garden',
      rating: 4.6,
      description: 'Famous botanical garden with glass house',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop',
      category: 'Nature'
    },
    {
      name: 'Cubbon Park',
      type: 'Park',
      rating: 4.5,
      description: 'Large park in the heart of the city',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
      category: 'Recreation'
    }
  ],
  'Chennai': [
    {
      name: 'Marina Beach',
      type: 'Beach',
      rating: 4.7,
      description: 'Second longest urban beach in the world',
      image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400&h=300&fit=crop',
      category: 'Beach'
    },
    {
      name: 'Kapaleeshwarar Temple',
      type: 'Temple',
      rating: 4.8,
      description: 'Ancient Dravidian architecture temple dedicated to Lord Shiva',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop',
      category: 'Religious'
    },
    {
      name: 'Fort St. George',
      type: 'Fort',
      rating: 4.5,
      description: 'First British fortress in India built in 1644',
      image: 'https://images.unsplash.com/photo-1608798392721-d8c90ddc5788?w=400&h=300&fit=crop',
      category: 'Historical'
    }
  ]
};

export const sampleFoodData = {
  'Mumbai': [
    {
      name: 'Trishna',
      type: 'Fine Dining',
      rating: 4.9,
      priceRange: '$$$',
      cuisine: 'Coastal Indian',
      description: 'Award-winning seafood restaurant with coastal Indian flavors',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
      specialties: ['Koliwada Prawns', 'Crab Curry', 'Fish Tikka']
    },
    {
      name: 'Mohammad Ali Road',
      type: 'Street Food',
      rating: 4.6,
      priceRange: '$',
      cuisine: 'Mughlai',
      description: 'Famous street food destination for kebabs and biryanis',
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      specialties: ['Seekh Kebab', 'Biryani', 'Falooda']
    },
    {
      name: 'Cafe Madras',
      type: 'South Indian',
      rating: 4.7,
      priceRange: '$$',
      cuisine: 'South Indian',
      description: 'Authentic South Indian cuisine since 1940',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
      specialties: ['Masala Dosa', 'Idli Sambar', 'Filter Coffee']
    }
  ],
  'Delhi': [
    {
      name: 'Karim\'s',
      type: 'Mughlai',
      rating: 4.8,
      priceRange: '$$',
      cuisine: 'Mughlai',
      description: 'Legendary Mughlai restaurant since 1913',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
      specialties: ['Mutton Korma', 'Chicken Jahangiri', 'Seekh Kebab']
    },
    {
      name: 'Chandni Chowk',
      type: 'Street Food',
      rating: 4.9,
      priceRange: '$',
      cuisine: 'North Indian',
      description: 'Historic market famous for street food',
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      specialties: ['Paranthe Wali Gali', 'Chole Bhature', 'Kulfi']
    },
    {
      name: 'Indian Accent',
      type: 'Modern Indian',
      rating: 4.7,
      priceRange: '$$$',
      cuisine: 'Contemporary Indian',
      description: 'Modern interpretation of Indian cuisine',
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
      specialties: ['Soy Keema', 'Blue Cheese Naan', 'Pork Ribs']
    }
  ],
  'Bangalore': [
    {
      name: 'MTR',
      type: 'Traditional',
      rating: 4.8,
      priceRange: '$$',
      cuisine: 'South Indian',
      description: 'Iconic restaurant serving traditional Karnataka food since 1924',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
      specialties: ['Rava Idli', 'Bisi Bele Bath', 'Kesari Bath']
    },
    {
      name: 'VV Puram Food Street',
      type: 'Street Food',
      rating: 4.6,
      priceRange: '$',
      cuisine: 'South Indian',
      description: 'Famous food street with authentic South Indian snacks',
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      specialties: ['Churmuri', 'Congress Bun', 'Pani Puri']
    }
  ],
  'Chennai': [
    {
      name: 'Dakshin',
      type: 'Fine Dining',
      rating: 4.9,
      priceRange: '$$$',
      cuisine: 'South Indian',
      description: 'Premium restaurant showcasing South Indian regional cuisine',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
      specialties: ['Chettinad Cuisine', 'Andhra Meals', 'Kerala Fish Curry']
    },
    {
      name: 'Saravana Bhavan',
      type: 'Vegetarian',
      rating: 4.7,
      priceRange: '$$',
      cuisine: 'South Indian',
      description: 'Famous chain known for authentic South Indian vegetarian food',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
      specialties: ['Masala Dosa', 'Sambar Vada', 'Payasam']
    }
  ]
};

export const sampleEvents = {
  'Mumbai': [
    {
      name: 'Ganesh Chaturthi',
      date: '2025-08-30 to 2025-09-08',
      type: 'Religious Festival',
      location: 'City-wide',
      description: 'Grand celebration of Lord Ganesha with processions',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop',
      price: 'Free'
    },
    {
      name: 'Mumbai International Film Festival',
      date: '2025-10-15 to 2025-10-22',
      type: 'Film Festival',
      location: 'Various Cinemas',
      description: 'Prestigious international film festival',
      image: 'https://images.unsplash.com/photo-1489599510573-0af02f485462?w=400&h=300&fit=crop',
      price: '₹200-500'
    }
  ],
  'Delhi': [
    {
      name: 'Diwali Festival of Lights',
      date: '2025-11-01',
      type: 'Cultural Festival',
      location: 'City-wide',
      description: 'Festival of lights celebrated across the city',
      image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=300&fit=crop',
      price: 'Free'
    },
    {
      name: 'Red Fort Sound & Light Show',
      date: 'Daily',
      type: 'Cultural Show',
      location: 'Red Fort',
      description: 'Historical sound and light show at Red Fort',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
      price: '₹80-150'
    }
  ],
  'Bangalore': [
    {
      name: 'Bangalore Literature Festival',
      date: '2025-11-15 to 2025-11-17',
      type: 'Literature',
      location: 'Various Venues',
      description: 'Annual celebration of literature and arts',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      price: 'Free-₹500'
    },
    {
      name: 'Karaga Festival',
      date: '2025-04-20',
      type: 'Traditional Festival',
      location: 'Dharmaraya Swamy Temple',
      description: 'Traditional festival celebrating goddess Draupadi',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      price: 'Free'
    }
  ],
  'Chennai': [
    {
      name: 'Chennai Music Season',
      date: '2025-12-15 to 2026-01-15',
      type: 'Classical Music',
      location: 'Various Sabhas',
      description: 'World\'s largest cultural event featuring Carnatic music',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      price: '₹50-300'
    },
    {
      name: 'Pongal Festival',
      date: '2025-01-14 to 2025-01-17',
      type: 'Harvest Festival',
      location: 'City-wide',
      description: 'Tamil harvest festival celebrating nature',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      price: 'Free'
    }
  ]
};

export const sampleWeatherData = {
  'Mumbai': {
    current: {
      temperature: '28°C',
      condition: 'Humid',
      humidity: '85%',
      windSpeed: '15 km/h',
      icon: '🌫️'
    },
    forecast: [
      { day: 'Today', high: '31°C', low: '25°C', condition: 'Humid', icon: '🌫️' },
      { day: 'Tomorrow', high: '29°C', low: '24°C', condition: 'Partly Cloudy', icon: '⛅' },
      { day: 'Thursday', high: '32°C', low: '26°C', condition: 'Sunny', icon: '☀️' },
      { day: 'Friday', high: '30°C', low: '24°C', condition: 'Thunderstorms', icon: '⛈️' }
    ]
  },
  'Delhi': {
    current: {
      temperature: '25°C',
      condition: 'Hazy',
      humidity: '60%',
      windSpeed: '8 km/h',
      icon: '🌫️'
    },
    forecast: [
      { day: 'Today', high: '28°C', low: '18°C', condition: 'Hazy', icon: '🌫️' },
      { day: 'Tomorrow', high: '30°C', low: '20°C', condition: 'Sunny', icon: '☀️' },
      { day: 'Thursday', high: '32°C', low: '22°C', condition: 'Hot', icon: '🌞' },
      { day: 'Friday', high: '29°C', low: '19°C', condition: 'Partly Cloudy', icon: '⛅' }
    ]
  },
  'Bangalore': {
    current: {
      temperature: '23°C',
      condition: 'Pleasant',
      humidity: '70%',
      windSpeed: '10 km/h',
      icon: '⛅'
    },
    forecast: [
      { day: 'Today', high: '26°C', low: '18°C', condition: 'Pleasant', icon: '⛅' },
      { day: 'Tomorrow', high: '27°C', low: '19°C', condition: 'Sunny', icon: '☀️' },
      { day: 'Thursday', high: '25°C', low: '17°C', condition: 'Light Rain', icon: '�️' },
      { day: 'Friday', high: '24°C', low: '16°C', condition: 'Cloudy', icon: '☁️' }
    ]
  },
  'Chennai': {
    current: {
      temperature: '32°C',
      condition: 'Hot & Humid',
      humidity: '80%',
      windSpeed: '12 km/h',
      icon: '🌞'
    },
    forecast: [
      { day: 'Today', high: '35°C', low: '27°C', condition: 'Hot & Humid', icon: '🌞' },
      { day: 'Tomorrow', high: '34°C', low: '26°C', condition: 'Sunny', icon: '☀️' },
      { day: 'Thursday', high: '33°C', low: '25°C', condition: 'Partly Cloudy', icon: '⛅' },
      { day: 'Friday', high: '31°C', low: '24°C', condition: 'Sea Breeze', icon: '🌊' }
    ]
  }
};

export const generateSampleReport = (destination: string) => {
  const dest = sampleDestinations.find(d => d.name === destination);
  if (!dest) return null;

  return {
    destination: dest.name,
    country: dest.country,
    description: dest.description,
    image: dest.image,
    transport: (sampleTransportData as any)[dest.name] || [],
    places: (samplePlaces as any)[dest.name] || [],
    food: (sampleFoodData as any)[dest.name] || [],
    events: (sampleEvents as any)[dest.name] || [],
    weather: (sampleWeatherData as any)[dest.name] || null,
    bestTimeToVisit: dest.name === 'Mumbai' ? 'October-March' : 
                     dest.name === 'Delhi' ? 'October-March' : 
                     dest.name === 'Bangalore' ? 'October-February' :
                     dest.name === 'Chennai' ? 'November-February' : 'Year-round',
    currency: 'Indian Rupee (₹)',
    language: dest.name === 'Mumbai' ? 'Hindi/Marathi/English' : 
              dest.name === 'Delhi' ? 'Hindi/English' : 
              dest.name === 'Bangalore' ? 'Kannada/English' :
              dest.name === 'Chennai' ? 'Tamil/English' : 'Hindi/English',
    timezone: 'IST (UTC+5:30)'
  };
};