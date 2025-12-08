import React, { useState, useEffect } from 'react';
import { CurrencyDollarIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import { exchangeRateAPI } from '../lib/api';

const RmbConversionPage = () => {
  const [rmbAmount, setRmbAmount] = useState('');
  const [ngnAmount, setNgnAmount] = useState('');
  const [exchangeRate, setExchangeRate] = useState(120.5);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [error, setError] = useState('');

  // Fetch exchange rate from database
  const fetchExchangeRate = async () => {
    setLoading(true);
    setError('');
    
    try {
      const data = await exchangeRateAPI.getCurrentRate();
      setExchangeRate(data.rate);
      setLastUpdated(new Date(data.lastUpdated));
    } catch (error) {
      console.error('Error fetching exchange rate:', error);
      setError('Failed to load exchange rate. Using default rate.');
      // Keep the current rate as fallback
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchExchangeRate();
  }, []);

  const convertRmbToNgn = (rmb) => {
    if (!rmb || isNaN(rmb)) return '';
    return (parseFloat(rmb) * exchangeRate).toFixed(2);
  };

  const convertNgnToRmb = (ngn) => {
    if (!ngn || isNaN(ngn)) return '';
    return (parseFloat(ngn) / exchangeRate).toFixed(2);
  };

  const handleRmbChange = (value) => {
    setRmbAmount(value);
    setNgnAmount(convertRmbToNgn(value));
  };

  const handleNgnChange = (value) => {
    setNgnAmount(value);
    setRmbAmount(convertNgnToRmb(value));
  };

  const swapCurrencies = () => {
    const tempRmb = rmbAmount;
    const tempNgn = ngnAmount;
    setRmbAmount(tempNgn);
    setNgnAmount(tempRmb);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <CurrencyDollarIcon className="h-16 w-16 text-primary-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">RMB to NGN Converter</h1>
          <p className="text-xl text-gray-600">
            Convert Chinese Yuan (RMB/CNY) to Nigerian Naira (NGN) at competitive rates
          </p>
        </div>

        {/* Exchange Rate Info */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Exchange Rate</h3>
              <p className="text-3xl font-bold text-primary-600">
                1 RMB = ₦{exchangeRate}
              </p>
              {error && (
                <p className="text-sm text-red-600 mt-2">{error}</p>
              )}
            </div>
            <div className="text-center md:text-right mt-4 md:mt-0">
              <p className="text-sm text-gray-500 mb-3">
                Last updated: {lastUpdated.toLocaleString()}
              </p>
              <button
                onClick={fetchExchangeRate}
                disabled={loading}
                className="bg-gradient-accent text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Updating...</span>
                  </div>
                ) : (
                  'Refresh Rate'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Conversion Calculator */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Currency Converter</h2>
          
          <div className="space-y-6">
            {/* RMB Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chinese Yuan (RMB/CNY)
              </label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={rmbAmount}
                  onChange={(e) => handleRmbChange(e.target.value)}
                  className="w-full px-4 py-4 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-xl"
                />
                <span className="absolute left-4 top-4 text-gray-500 font-semibold">¥</span>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapCurrencies}
                className="bg-gray-100 hover:bg-gray-200 p-3 rounded-full transition-colors duration-200"
              >
                <ArrowsRightLeftIcon className="h-6 w-6 text-gray-600 transform rotate-90" />
              </button>
            </div>

            {/* NGN Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nigerian Naira (NGN)
              </label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={ngnAmount}
                  onChange={(e) => handleNgnChange(e.target.value)}
                  className="w-full px-4 py-4 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-xl"
                />
                <span className="absolute left-4 top-4 text-gray-500 font-semibold">₦</span>
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Quick amounts (RMB):</p>
              <div className="grid grid-cols-4 gap-3">
                {[100, 500, 1000, 5000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleRmbChange(amount.toString())}
                    className="bg-gray-100 hover:bg-primary-100 hover:text-primary-700 px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    ¥{amount}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact for Payment Services */}
          <div className="mt-8 p-6 bg-gradient-primary rounded-xl text-center">
            <h3 className="text-xl font-bold text-white mb-2">Need Payment Assistance?</h3>
            <p className="text-blue-100 mb-4">
              Let us handle your RMB payments to Chinese suppliers with our secure payment services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348144374266?text=Hello,%20I%20need%20help%20with%20RMB%20payments"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-accent text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Contact Us for Payment Services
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
        </div>
      </div>
    </div>
  );
};

export default RmbConversionPage;