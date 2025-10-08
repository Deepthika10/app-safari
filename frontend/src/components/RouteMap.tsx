import React from 'react';
import { TravelPlace, RouteDetails } from '../data/routeData';

interface RouteMapProps {
  fromPlace: TravelPlace;
  toPlace: TravelPlace;
  routeDetails: RouteDetails;
}

const RouteMap: React.FC<RouteMapProps> = ({ fromPlace, toPlace, routeDetails }) => {
  // Calculate positions for visual representation
  const getRelativePosition = (lat: number, lng: number, minLat: number, maxLat: number, minLng: number, maxLng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  const minLat = Math.min(fromPlace.coordinates.lat, toPlace.coordinates.lat) - 1;
  const maxLat = Math.max(fromPlace.coordinates.lat, toPlace.coordinates.lat) + 1;
  const minLng = Math.min(fromPlace.coordinates.lng, toPlace.coordinates.lng) - 1;
  const maxLng = Math.max(fromPlace.coordinates.lng, toPlace.coordinates.lng) + 1;

  const fromPos = getRelativePosition(fromPlace.coordinates.lat, fromPlace.coordinates.lng, minLat, maxLat, minLng, maxLng);
  const toPos = getRelativePosition(toPlace.coordinates.lat, toPlace.coordinates.lng, minLat, maxLat, minLng, maxLng);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl border">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Route Visualization: {fromPlace.city} → {toPlace.city}
      </h3>
      
      {/* Map Container */}
      <div className="relative bg-gradient-to-br from-blue-100 to-green-100 rounded-lg h-64 overflow-hidden border-2 border-blue-200">
        {/* Background pattern to simulate map */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(0,0,255,0.1) 1px, transparent 1px),
              linear-gradient(rgba(0,0,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}></div>
        </div>

        {/* Route Line */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#3B82F6" />
            </marker>
          </defs>
          <line
            x1={`${fromPos.x}%`}
            y1={`${fromPos.y}%`}
            x2={`${toPos.x}%`}
            y2={`${toPos.y}%`}
            stroke="#3B82F6"
            strokeWidth="3"
            strokeDasharray="8,4"
            markerEnd="url(#arrowhead)"
          />
        </svg>

        {/* Source Point */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${fromPos.x}%`, top: `${fromPos.y}%` }}
        >
          <div className="relative">
            <div className="bg-green-500 w-6 h-6 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              📍 {fromPlace.name}
            </div>
          </div>
        </div>

        {/* Destination Point */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${toPos.x}%`, top: `${toPos.y}%` }}
        >
          <div className="relative">
            <div className="bg-red-500 w-6 h-6 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              🎯 {toPlace.name}
            </div>
          </div>
        </div>

        {/* Distance and Time Info */}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-md">
          <div className="text-xs font-semibold text-gray-700">
            📏 {routeDetails.distance}
          </div>
          <div className="text-xs text-gray-600">
            ⏱️ {routeDetails.estimatedTime}
          </div>
        </div>

        {/* Transport Mode Icons */}
        <div className="absolute bottom-2 left-2 flex gap-1">
          {routeDetails.transportOptions.map((option, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-sm" title={option.mode}>
              <span className="text-lg">{option.icon}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Route Information */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-sm font-semibold text-green-700 mb-1">📍 FROM</div>
          <div className="text-xs text-gray-600">{fromPlace.city}, {fromPlace.state}</div>
          <div className="text-xs text-gray-500">{fromPlace.type}</div>
        </div>
        
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-sm font-semibold text-blue-700 mb-1">🛣️ ROUTE</div>
          <div className="text-xs text-gray-600">{routeDetails.distance}</div>
          <div className="text-xs text-gray-500">{routeDetails.estimatedTime}</div>
        </div>
        
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-sm font-semibold text-red-700 mb-1">🎯 TO</div>
          <div className="text-xs text-gray-600">{toPlace.city}, {toPlace.state}</div>
          <div className="text-xs text-gray-500">{toPlace.type}</div>
        </div>
      </div>

      {/* Route Highlights */}
      {routeDetails.routeHighlights.length > 0 && (
        <div className="mt-3 bg-yellow-50 rounded-lg p-3 border border-yellow-200">
          <div className="text-sm font-semibold text-yellow-800 mb-2">🌟 Route Highlights</div>
          <div className="flex flex-wrap gap-1">
            {routeDetails.routeHighlights.map((highlight, index) => (
              <span key={index} className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full">
                {highlight}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteMap;