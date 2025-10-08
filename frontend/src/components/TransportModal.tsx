import React from 'react';
import { sampleTransportData } from '../data/sampleData';

interface TransportModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: string;
}

const TransportModal: React.FC<TransportModalProps> = ({ isOpen, onClose, destination }) => {
  if (!isOpen) return null;

  const transportOptions = (sampleTransportData as any)[destination] || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10"
        >
          ×
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🚌</span>
            <div>
              <h2 className="text-2xl font-bold">Transport in {destination}</h2>
              <p className="text-blue-100">Find the best ways to get around</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {transportOptions.length > 0 ? (
            <div className="grid gap-6">
              {transportOptions.map((transport: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{transport.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{transport.type}</h3>
                      <p className="text-gray-600 mb-4">{transport.route}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="bg-blue-50 rounded-lg p-3">
                          <div className="font-semibold text-blue-600">Fare</div>
                          <div className="text-gray-700">{transport.fare}</div>
                        </div>
                        <div className="bg-green-50 rounded-lg p-3">
                          <div className="font-semibold text-green-600">Duration</div>
                          <div className="text-gray-700">{transport.duration}</div>
                        </div>
                        <div className="bg-purple-50 rounded-lg p-3">
                          <div className="font-semibold text-purple-600">Frequency</div>
                          <div className="text-gray-700">{transport.frequency}</div>
                        </div>
                        <div className="bg-orange-50 rounded-lg p-3">
                          <div className="font-semibold text-orange-600">Type</div>
                          <div className="text-gray-700">{transport.type}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🚌</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No transport data available</h3>
              <p className="text-gray-600">Transport information for {destination} is not available yet.</p>
            </div>
          )}

          {/* Tips Section */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Transport Tips for {destination}
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                Purchase day passes for unlimited public transport access
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                Download local transport apps for real-time schedules
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                Avoid rush hours (7-9 AM, 5-7 PM) when possible
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                Keep small change ready for buses and local transport
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportModal;