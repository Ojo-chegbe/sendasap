import React, { useState, useEffect } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { trackingAPI } from '../lib/api';

const AdminTrackingPage = () => {
  const [trackingRecords, setTrackingRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [generatingId, setGeneratingId] = useState(false);
  const [formData, setFormData] = useState({
    tracking_id: '',
    customer_name: '',
    shipment_type: '',
    origin: '',
    destination: '',
    estimated_delivery: '',
    current_status: 'Order Received'
  });

  const statusOptions = [
    'Order Received',
    'Processing at Warehouse',
    'Shipped from Origin Country',
    'In Transit',
    'Arrived in Nigeria',
    'Ready for Pickup / Out for Delivery',
    'Delivered'
  ];

  // Load tracking records on component mount
  useEffect(() => {
    loadTrackingRecords();
  }, []);

  const loadTrackingRecords = async () => {
    setLoading(true);
    try {
      const records = await trackingAPI.getAllRecords();
      setTrackingRecords(records);
    } catch (error) {
      console.error('Error loading tracking records:', error);
      setMessage('Failed to load tracking records');
    }
    setLoading(false);
  };

  const generateTrackingId = async () => {
    setGeneratingId(true);
    try {
      const result = await trackingAPI.generateTrackingId();
      if (result.success && result.tracking_id) {
        setFormData({...formData, tracking_id: result.tracking_id});
        setMessage('Tracking ID generated successfully');
      } else {
        setMessage(result.message || 'Failed to generate tracking ID');
      }
    } catch (error) {
      console.error('Error generating tracking ID:', error);
      setMessage('Failed to generate tracking ID. Please try again.');
    }
    setGeneratingId(false);
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let result;
      if (editingRecord) {
        result = await trackingAPI.updateRecord(editingRecord.id, formData);
      } else {
        result = await trackingAPI.createRecord(formData);
      }
      
      if (result.success) {
        setMessage(result.message);
        await loadTrackingRecords();
        resetForm();
      } else {
        setMessage(result.message || 'Operation failed');
      }
    } catch (error) {
      console.error('Error saving tracking record:', error);
      setMessage('Failed to save tracking record. Please try again.');
    }
    
    setLoading(false);
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  const resetForm = () => {
    setFormData({
      tracking_id: '',
      customer_name: '',
      shipment_type: '',
      origin: '',
      destination: '',
      estimated_delivery: '',
      current_status: 'Order Received'
    });
    setShowForm(false);
    setEditingRecord(null);
    setGeneratingId(false);
  };

  const handleEdit = (record) => {
    setFormData({
      tracking_id: record.tracking_id,
      customer_name: record.customer_name,
      shipment_type: record.shipment_type,
      origin: record.origin,
      destination: record.destination,
      estimated_delivery: record.estimated_delivery,
      current_status: record.current_status
    });
    setEditingRecord(record);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this tracking record?')) {
      setLoading(true);
      try {
        const result = await trackingAPI.deleteRecord(id);
        if (result.success) {
          setMessage(result.message);
          await loadTrackingRecords();
        } else {
          setMessage(result.message || 'Failed to delete record');
        }
      } catch (error) {
        console.error('Error deleting tracking record:', error);
        setMessage('Failed to delete tracking record. Please try again.');
      }
      setLoading(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Admin - Tracking Management</h1>
            <p className="text-xl text-gray-600 mt-2">Manage shipment tracking records</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Tracking Record</span>
          </button>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
            message.includes('successfully') || message.includes('created') || message.includes('updated') || message.includes('deleted')
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <span>{message}</span>
          </div>
        )}

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {editingRecord ? 'Edit Tracking Record' : 'Add New Tracking Record'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tracking ID
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.tracking_id}
                        onChange={(e) => setFormData({...formData, tracking_id: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="SAS001234"
                      />
                      {!editingRecord && (
                        <button
                          type="button"
                          onClick={generateTrackingId}
                          disabled={generatingId}
                          className="mt-2 text-sm text-primary-600 hover:text-primary-800 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-1"
                        >
                          <ArrowPathIcon className={`h-4 w-4 ${generatingId ? 'animate-spin' : ''}`} />
                          <span>
                            {generatingId ? 'Generating unique tracking ID...' : 'Generate unique tracking ID'}
                          </span>
                        </button>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Customer Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.customer_name}
                        onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Customer Name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Shipment Type
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipment_type}
                        onChange={(e) => setFormData({...formData, shipment_type: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Electronics, Fashion, etc."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Origin
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.origin}
                        onChange={(e) => setFormData({...formData, origin: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Guangzhou, China"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Destination
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.destination}
                        onChange={(e) => setFormData({...formData, destination: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Lagos, Nigeria"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estimated Delivery
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.estimated_delivery}
                        onChange={(e) => setFormData({...formData, estimated_delivery: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Status
                    </label>
                    <select
                      value={formData.current_status}
                      onChange={(e) => setFormData({...formData, current_status: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                    >
                      {editingRecord ? 'Update Record' : 'Create Record'}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Records Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tracking ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Route
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Est. Delivery
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {trackingRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {record.tracking_id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.customer_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.shipment_type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.origin} → {record.destination}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
                        {record.current_status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.estimated_delivery}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(record)}
                          className="text-primary-600 hover:text-primary-900 p-1"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="text-red-600 hover:text-red-900 p-1"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {trackingRecords.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">No tracking records found. Add your first record above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTrackingPage;