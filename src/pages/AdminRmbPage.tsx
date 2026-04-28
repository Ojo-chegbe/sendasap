import React, { useState, useEffect } from 'react';
import { CurrencyDollarIcon, CheckIcon } from '@heroicons/react/24/outline';
import { exchangeRateAPI } from '../lib/api';

const AdminRmbPage = () => {
  const [currentRate, setCurrentRate] = useState(120.5);
  const [newRate, setNewRate] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [rateHistory, setRateHistory] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Load current rate and history on component mount
  useEffect(() => {
    loadCurrentRate();
    loadRateHistory();
  }, []);

  const loadCurrentRate = async () => {
    try {
      const data = await exchangeRateAPI.getCurrentRate();
      setCurrentRate(data.rate);
      setLastUpdated(new Date(data.lastUpdated));
    } catch (error) {
      console.error('Error loading current rate:', error);
      setMessage('Failed to load current exchange rate');
    }
  };

  const loadRateHistory = async () => {
    try {
      const history = await exchangeRateAPI.getRateHistory();
      setRateHistory(history);
    } catch (error) {
      console.error('Error loading rate history:', error);
    }
  };

  const handleUpdateRate = async (e) => {
    e.preventDefault();
    if (!newRate || isNaN(newRate) || parseFloat(newRate) <= 0) {
      setMessage('Please enter a valid exchange rate');
      return;
    }

    setLoading(true);
    
    try {
      const result = await exchangeRateAPI.updateRate(parseFloat(newRate));
      
      if (result.success) {
        setCurrentRate(parseFloat(newRate));
        setNewRate('');
        setMessage('Exchange rate updated successfully!');
        setLastUpdated(new Date());
        
        // Reload rate history
        await loadRateHistory();
      } else {
        setMessage(result.message || 'Failed to update exchange rate');
      }
    } catch (error) {
      console.error('Error updating rate:', error);
      setMessage('Failed to update exchange rate. Please try again.');
    }
    
    setLoading(false);
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <CurrencyDollarIcon className="h-16 w-16 text-primary-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Admin - RMB Exchange Rate Management</h1>
          <p className="text-xl text-gray-600">
            Manage the RMB to NGN exchange rate displayed to customers
          </p>
        </div>

        {/* Current Rate Display */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Current Exchange Rate</h2>
            <div className="text-5xl font-bold text-primary-600 mb-2">
              1 RMB = ₦{currentRate}
            </div>
            <p className="text-gray-500">
              Last updated: {lastUpdated.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Update Rate Form */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Update Exchange Rate</h3>
          
          {message && (
            <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
              message.includes('successfully') 
                ? 'bg-green-100 text-green-800 border border-green-200' 
                : 'bg-red-100 text-red-800 border border-red-200'
            }`}>
              {message.includes('successfully') && <CheckIcon className="h-5 w-5" />}
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleUpdateRate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Exchange Rate (1 RMB = ? NGN)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  placeholder="Enter new rate (e.g., 120.50)"
                  value={newRate}
                  onChange={(e) => setNewRate(e.target.value)}
                  className="w-full px-4 py-4 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-xl"
                  required
                />
                <span className="absolute left-4 top-4 text-gray-500 font-semibold">₦</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Enter the new exchange rate that will be displayed to customers on the conversion page
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Important Notes:</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• This rate will be immediately visible to all customers</li>
                <li>• Consider adding a small margin to account for fluctuations</li>
                <li>• Current market rate should be researched before updating</li>
                <li>• All existing conversion calculations will use the new rate</li>
              </ul>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-primary text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Updating...</span>
                  </>
                ) : (
                  'Update Exchange Rate'
                )}
              </button>
              
              <button
                type="button"
                onClick={() => setNewRate('')}
                className="px-6 py-4 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Rate History */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Rate Updates</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {rateHistory.length > 0 ? (
                  rateHistory.map((record, index) => {
                    const date = new Date(record.created_at);
                    const previousRate = index < rateHistory.length - 1 ? rateHistory[index + 1].rate : null;
                    const change = previousRate ? record.rate - previousRate : 0;
                    
                    return (
                      <tr key={record.id}>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                          {date.toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                          {date.toLocaleTimeString()}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                          ₦{record.rate}
                          {previousRate && (
                            <span className={`ml-2 text-xs ${
                              change > 0 ? 'text-green-600' : change < 0 ? 'text-red-600' : 'text-gray-500'
                            }`}>
                              {change > 0 ? '+' : ''}{change.toFixed(2)}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="3" className="px-4 py-4 text-center text-sm text-gray-500">
                      No rate history available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRmbPage;