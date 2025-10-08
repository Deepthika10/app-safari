// Route planning data for City Safari
export interface TravelPlace {
  id: string;
  name: string;
  city: string;
  state: string;
  type: string;
  coordinates: { lat: number; lng: number };
  description: string;
  image: string;
  popularTimes: string[];
  rating: number;
}

export interface TransportOption {
  mode: string;
  provider: string;
  duration: string;
  cost: string;
  frequency: string;
  timings: string[];
  features: string[];
  icon: string;
}

export interface RouteDetails {
  from: string;
  to: string;
  distance: string;
  estimatedTime: string;
  transportOptions: TransportOption[];
  routeHighlights: string[];
  bestTime: string;
  traffic: string;
}

// Popular places for source/destination selection
export const popularPlaces: TravelPlace[] = [
  {
    id: 'mumbai-cst',
    name: 'Chhatrapati Shivaji Terminus',
    city: 'Mumbai',
    state: 'Maharashtra',
    type: 'Railway Station',
    coordinates: { lat: 18.9401, lng: 72.8347 },
    description: 'Historic railway terminus and UNESCO World Heritage Site',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    popularTimes: ['7:00-9:00 AM', '6:00-8:00 PM'],
    rating: 4.6
  },
  {
    id: 'delhi-cp',
    name: 'Connaught Place',
    city: 'Delhi',
    state: 'Delhi',
    type: 'Commercial Hub',
    coordinates: { lat: 28.6304, lng: 77.2177 },
    description: 'Central business district and shopping hub of Delhi',
    image: 'https://images.unsplash.com/photo-1597149738851-a4103d225cbe?w=400&h=300&fit=crop',
    popularTimes: ['10:00 AM-2:00 PM', '5:00-9:00 PM'],
    rating: 4.5
  },
  {
    id: 'bangalore-mg-road',
    name: 'MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    type: 'Shopping Street',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    description: 'Premier shopping and business district of Bangalore',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
    popularTimes: ['11:00 AM-3:00 PM', '6:00-10:00 PM'],
    rating: 4.4
  },
  {
    id: 'chennai-marina',
    name: 'Marina Beach',
    city: 'Chennai',
    state: 'Tamil Nadu',
    type: 'Beach',
    coordinates: { lat: 13.0475, lng: 80.2824 },
    description: 'Second longest urban beach in the world',
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400&h=300&fit=crop',
    popularTimes: ['6:00-8:00 AM', '5:00-7:00 PM'],
    rating: 4.7
  },
  {
    id: 'kolkata-howrah',
    name: 'Howrah Bridge',
    city: 'Kolkata',
    state: 'West Bengal',
    type: 'Landmark',
    coordinates: { lat: 22.5851, lng: 88.3468 },
    description: 'Iconic cantilever bridge over Hooghly River',
    image: 'https://images.unsplash.com/photo-1609298041190-3efaf889b345?w=400&h=300&fit=crop',
    popularTimes: ['7:00-9:00 AM', '6:00-8:00 PM'],
    rating: 4.8
  },
  {
    id: 'pune-shivajinagar',
    name: 'Shivajinagar',
    city: 'Pune',
    state: 'Maharashtra',
    type: 'Commercial Area',
    coordinates: { lat: 18.5304, lng: 73.8567 },
    description: 'Major commercial and shopping district in Pune',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop',
    popularTimes: ['10:00 AM-1:00 PM', '4:00-8:00 PM'],
    rating: 4.3
  }
];

// Comprehensive route data between places
export const routeDatabase: { [key: string]: RouteDetails } = {
  'mumbai-cst_to_delhi-cp': {
    from: 'mumbai-cst',
    to: 'delhi-cp',
    distance: '1,154 km',
    estimatedTime: '16-24 hours',
    transportOptions: [
      {
        mode: 'Train',
        provider: 'Indian Railways',
        duration: '16-20 hours',
        cost: '₹500-3,500',
        frequency: '8-10 trains daily',
        timings: ['6:00 AM', '8:30 AM', '11:45 AM', '2:15 PM', '5:20 PM', '8:55 PM', '11:10 PM'],
        features: ['AC Coaches', 'Sleeper', 'Meals Available', 'WiFi in select trains'],
        icon: '🚆'
      },
      {
        mode: 'Flight',
        provider: 'Multiple Airlines',
        duration: '2.5 hours',
        cost: '₹3,500-12,000',
        frequency: '40+ flights daily',
        timings: ['5:30 AM', '7:00 AM', '9:15 AM', '11:30 AM', '2:45 PM', '5:00 PM', '7:30 PM', '10:15 PM'],
        features: ['Multiple carriers', 'Direct flights', 'In-flight meals', 'Baggage allowance'],
        icon: '✈️'
      },
      {
        mode: 'Bus',
        provider: 'Private/Government',
        duration: '18-22 hours',
        cost: '₹800-2,500',
        frequency: '15-20 buses daily',
        timings: ['6:00 PM', '7:30 PM', '8:45 PM', '9:30 PM', '10:15 PM'],
        features: ['AC/Non-AC', 'Sleeper', 'Semi-sleeper', 'GPS tracking'],
        icon: '🚌'
      }
    ],
    routeHighlights: ['Crosses 4 states', 'Scenic Western Ghats', 'Historic railway route'],
    bestTime: 'October to March',
    traffic: 'Heavy during festival seasons'
  },
  'mumbai-cst_to_bangalore-mg-road': {
    from: 'mumbai-cst',
    to: 'bangalore-mg-road',
    distance: '842 km',
    estimatedTime: '12-18 hours',
    transportOptions: [
      {
        mode: 'Train',
        provider: 'Indian Railways',
        duration: '12-14 hours',
        cost: '₹400-2,800',
        frequency: '5-7 trains daily',
        timings: ['7:40 AM', '11:50 AM', '6:20 PM', '10:45 PM'],
        features: ['Udyan Express', 'AC Coaches', 'Pantry car', 'Online booking'],
        icon: '🚆'
      },
      {
        mode: 'Flight',
        provider: 'Multiple Airlines',
        duration: '1.5 hours',
        cost: '₹3,000-10,000',
        frequency: '25+ flights daily',
        timings: ['6:15 AM', '8:30 AM', '11:00 AM', '1:45 PM', '4:20 PM', '7:00 PM', '9:45 PM'],
        features: ['Frequent flights', 'Direct route', 'Multiple airlines', 'Web check-in'],
        icon: '✈️'
      },
      {
        mode: 'Bus',
        provider: 'MSRTC/KSRTC',
        duration: '14-16 hours',
        cost: '₹600-2,000',
        frequency: '10-12 buses daily',
        timings: ['7:00 PM', '8:30 PM', '9:15 PM', '10:00 PM'],
        features: ['Volvo AC', 'Semi-sleeper', 'Rest stops', 'Online booking'],
        icon: '🚌'
      }
    ],
    routeHighlights: ['Deccan Plateau route', 'Passes through Pune', 'Scenic countryside'],
    bestTime: 'November to February',
    traffic: 'Moderate, avoid monsoon season'
  },
  'delhi-cp_to_bangalore-mg-road': {
    from: 'delhi-cp',
    to: 'bangalore-mg-road',
    distance: '2,060 km',
    estimatedTime: '24-36 hours',
    transportOptions: [
      {
        mode: 'Train',
        provider: 'Indian Railways',
        duration: '34-36 hours',
        cost: '₹800-4,500',
        frequency: '2-3 trains daily',
        timings: ['8:50 PM (Karnataka Express)', '12:20 PM (Rajdhani)'],
        features: ['Long distance', 'AC tiers available', 'Meals included', 'Bio-toilets'],
        icon: '🚆'
      },
      {
        mode: 'Flight',
        provider: 'Multiple Airlines',
        duration: '2.5-3 hours',
        cost: '₹4,000-15,000',
        frequency: '20+ flights daily',
        timings: ['6:00 AM', '9:20 AM', '12:40 PM', '3:55 PM', '7:10 PM', '10:25 PM'],
        features: ['Direct flights', 'Premium airlines', 'Lounge access', 'Frequent departures'],
        icon: '✈️'
      }
    ],
    routeHighlights: ['Crosses multiple states', 'Historic Grand Trunk Road', 'Cultural diversity'],
    bestTime: 'October to March',
    traffic: 'Heavy during winter months'
  },
  'chennai-marina_to_mumbai-cst': {
    from: 'chennai-marina',
    to: 'mumbai-cst',
    distance: '1,279 km',
    estimatedTime: '18-24 hours',
    transportOptions: [
      {
        mode: 'Train',
        provider: 'Indian Railways',
        duration: '20-22 hours',
        cost: '₹600-3,800',
        frequency: '4-5 trains daily',
        timings: ['1:25 PM', '6:20 PM', '11:40 PM'],
        features: ['Chennai Express', 'Dadar Express', 'AC coaches', 'Catering'],
        icon: '🚆'
      },
      {
        mode: 'Flight',
        provider: 'Multiple Airlines',
        duration: '2 hours',
        cost: '₹3,500-12,000',
        frequency: '15+ flights daily',
        timings: ['7:30 AM', '10:15 AM', '1:50 PM', '5:25 PM', '8:40 PM', '11:05 PM'],
        features: ['Direct flights', 'Multiple carriers', 'Business class', 'Online check-in'],
        icon: '✈️'
      },
      {
        mode: 'Bus',
        provider: 'TNSTC/MSRTC',
        duration: '22-24 hours',
        cost: '₹900-2,800',
        frequency: '8-10 buses daily',
        timings: ['6:30 PM', '7:45 PM', '8:30 PM', '9:15 PM'],
        features: ['Multi-axle Volvo', 'Sleeper coach', 'GPS enabled', 'Rest stops'],
        icon: '🚌'
      }
    ],
    routeHighlights: ['Coastal route via Goa', 'Western Ghats scenery', 'Beach towns'],
    bestTime: 'November to February',
    traffic: 'Heavy during festival seasons'
  },
  'kolkata-howrah_to_delhi-cp': {
    from: 'kolkata-howrah',
    to: 'delhi-cp',
    distance: '1,472 km',
    estimatedTime: '18-26 hours',
    transportOptions: [
      {
        mode: 'Train',
        provider: 'Indian Railways',
        duration: '17-19 hours',
        cost: '₹500-4,000',
        frequency: '6-8 trains daily',
        timings: ['4:55 AM', '2:20 PM', '4:05 PM', '7:10 PM', '8:05 PM'],
        features: ['Rajdhani Express', 'Duronto Express', 'Premium trains', 'Onboard meals'],
        icon: '🚆'
      },
      {
        mode: 'Flight',
        provider: 'Multiple Airlines',
        duration: '2.5 hours',
        cost: '₹4,000-13,000',
        frequency: '20+ flights daily',
        timings: ['6:45 AM', '9:30 AM', '12:15 PM', '3:40 PM', '6:55 PM', '9:20 PM'],
        features: ['Frequent service', 'Business lounges', 'Premium dining', 'Priority boarding'],
        icon: '✈️'
      }
    ],
    routeHighlights: ['Grand Trunk Road', 'Ganga plains', 'Historic cities en route'],
    bestTime: 'October to March',
    traffic: 'Moderate to heavy year-round'
  }
};

// Generate route key for lookup
export const getRouteKey = (fromId: string, toId: string): string => {
  return `${fromId}_to_${toId}`;
};

// Get route details between two places
export const getRouteDetails = (fromId: string, toId: string): RouteDetails | null => {
  const key = getRouteKey(fromId, toId);
  return routeDatabase[key] || null;
};

// Generate comprehensive travel report
export const generateTravelReport = (fromId: string, toId: string) => {
  const fromPlace = popularPlaces.find(p => p.id === fromId);
  const toPlace = popularPlaces.find(p => p.id === toId);
  const route = getRouteDetails(fromId, toId);

  if (!fromPlace || !toPlace || !route) return null;

  return {
    route: {
      from: fromPlace,
      to: toPlace,
      details: route
    },
    summary: {
      totalDistance: route.distance,
      estimatedTime: route.estimatedTime,
      recommendedMode: route.transportOptions[0], // First option is usually fastest
      costRange: `${route.transportOptions[route.transportOptions.length - 1].cost.split('-')[0]} - ${route.transportOptions[0].cost.split('-')[1] || route.transportOptions[0].cost}`,
      bestTravelTime: route.bestTime
    },
    recommendations: {
      fastestOption: route.transportOptions.reduce((prev, curr) => 
        parseInt(prev.duration.split('-')[0]) < parseInt(curr.duration.split('-')[0]) ? prev : curr
      ),
      cheapestOption: route.transportOptions.reduce((prev, curr) => 
        parseInt(prev.cost.replace(/₹|,/g, '').split('-')[0]) < parseInt(curr.cost.replace(/₹|,/g, '').split('-')[0]) ? prev : curr
      ),
      comfortableOption: route.transportOptions.find(option => option.mode === 'Train') || route.transportOptions[0]
    },
    tips: [
      `Best travel time: ${route.bestTime}`,
      `Distance: ${route.distance}`,
      `Traffic conditions: ${route.traffic}`,
      ...route.routeHighlights
    ]
  };
};