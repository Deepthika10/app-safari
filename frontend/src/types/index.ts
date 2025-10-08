export interface DestinationReport {
  source: string;
  destination: string;
  transport: Transport[];
  places: Place[];
  food: Restaurant[];
  events: Event[];
  weather: Weather;
}

export interface Transport {
  type: 'bus' | 'train' | 'auto';
  provider: string;
  route?: string;
  fare?: number;
  duration?: string;
  description: string;
}

export interface Place {
  name: string;
  type: string;
  rating?: number;
  description: string;
  location?: string;
}

export interface Restaurant {
  name: string;
  address?: string;
  cuisine?: string;
  category?: string;
  rating?: number;
  priceRange?: string;
  location?: string;
  description?: string;
  distance?: number; // in kilometers
  latitude?: number;
  longitude?: number;
}

export interface Event {
  title: string;
  date: string;
  venue?: string;
  type: string;
  price?: string;
  description: string;
}

export interface Weather {
  temperature: number;
  condition: string;
  humidity?: number;
  windSpeed?: number;
  description: string;
}

export interface TranslationRequest {
  text: string;
  target: string;
}

export interface TranslationResponse {
  translatedText: string;
}

