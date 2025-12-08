import React, { useState, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon, TruckIcon, CheckCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { trackingAPI } from '../lib/api';

const TrackingPage = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isPolling, setIsPolling] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const pollingIntervalRef = useRef(null);

  // Polling function to check for updates
  const pollForUpdates = async () => {
    if (!trackingNumber.trim() || !trackingResult) return;
    
    try {
      const result = await trackingAPI.searchTracking(trackingNumber.trim());
      if (result) {
        // Check if there are any changes
        const hasChanges = 
          result.current_status !== trackingResult.current_status ||
          JSON.stringify(result.status_history) !== JSON.stringify(trackingResult.status_history);
        
        if (hasChanges) {
          setTrackingResult(result);
          setLastUpdate(new Date());
        }
      }
    } catch (error) {
      console.error('Error polling for updates:', error);
    }
  };

  // Start polling when tracking result is available
  useEffect(() => {
    if (trackingResult && !isPolling) {
      setIsPolling(true);
      pollingIntervalRef.current = setInterval(pollForUpdates, 30000); // Poll every 30 seconds
    }
    
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, [trackingResult, isPolling]);

  // Cleanup polling when component unmounts or tracking result is cleared
  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, []);

  const handleTrack = async () => {
    if (!trackingNumber.trim()) return;
    
    setLoading(true);
    setError('');
    setTrackingResult(null);
    setHasSearched(true); // Mark that a search has been attempted
    setIsPolling(false); // Stop any existing polling
    
    // Clear existing polling interval
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    
    try {
      const result = await trackingAPI.searchTracking(trackingNumber.trim());
      setTrackingResult(result);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error searching tracking record:', error);
      setError('Failed to search tracking record. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <TruckIcon className="h-16 w-16 text-primary-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Track Your Shipment</h1>
          <p className="text-xl text-gray-600">
            Enter your tracking number to get real-time updates on your shipment status
          </p>
        </div>

        {/* Tracking Input */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Enter tracking number (e.g., SAS001234)"
                value={trackingNumber}
                onChange={(e) => {
                  setTrackingNumber(e.target.value);
                  // Reset search state when user starts typing
                  if (hasSearched) {
                    setHasSearched(false);
                    setTrackingResult(null);
                    setError('');
                  }
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              />
            </div>
            <button
              onClick={handleTrack}
              disabled={loading}
              className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
              ) : (
                <>
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  <span>Track</span>
                </>
              )}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-800 border border-red-200 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {/* Tracking Results */}
        {trackingResult && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Real-time update indicator */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Shipment Details</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                {isPolling && (
                  <div className="flex items-center space-x-2">
                    <div className="animate-pulse w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Live updates enabled</span>
                  </div>
                )}
                {lastUpdate && (
                  <span>
                    Last updated: {lastUpdate.toLocaleTimeString()}
                  </span>
                )}
              </div>
            </div>
            
            {/* Shipment Info */}
            <div className="border-b pb-6 mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Customer Name</p>
                  <p className="font-semibold text-gray-900">{trackingResult.customer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Shipment Type</p>
                  <p className="font-semibold text-gray-900">{trackingResult.shipment_type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Origin</p>
                  <p className="font-semibold text-gray-900">{trackingResult.origin}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Destination</p>
                  <p className="font-semibold text-gray-900">{trackingResult.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Current Status</p>
                  <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                    {trackingResult.current_status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                  <p className="font-semibold text-gray-900">{trackingResult.estimated_delivery}</p>
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Shipment Timeline</h3>
              <div className="relative">
                {trackingResult.status_history && trackingResult.status_history.length > 0 ? (
                  trackingResult.status_history.map((status, index) => (
                    <div key={index} className="flex items-start space-x-4 mb-6 last:mb-0">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        status.completed 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        {status.completed ? (
                          <CheckCircleIcon className="h-5 w-5" />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-current"></div>
                        )}
                      </div>
                      
                      {/* Connecting line */}
                      {index < trackingResult.status_history.length - 1 && (
                        <div className={`absolute left-4 w-px h-6 mt-8 ${
                          status.completed ? 'bg-green-300' : 'bg-gray-300'
                        }`} style={{ top: `${index * 96 + 32}px` }}></div>
                      )}
                      
                      <div className="flex-1">
                        <h4 className={`font-semibold ${
                          status.completed ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {status.status}
                        </h4>
                        {status.completed && (
                          <p className="text-sm text-gray-500 mt-1">
                            {status.date} at {status.time}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No status history available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* No Results - Only show after user has actually searched */}
        {hasSearched && trackingResult === null && !loading && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-gray-400 mb-4">
              <TruckIcon className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Tracking number not found
            </h3>
            <p className="text-gray-600 mb-6">
              Please check your tracking number and try again, or contact us for assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348144374266?text=Hello,%20I%20need%20help%20tracking%20my%20shipment"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Contact Support
              </a>
              <a
                href="https://t.me/Sendasapwholesale"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Join Telegram Channel
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingPage;