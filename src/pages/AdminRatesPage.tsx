import React, { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  XMarkIcon,
  CheckIcon,
  ArrowRightIcon,
  ArrowsRightLeftIcon
} from '@heroicons/react/24/outline';
import { rateCardAPI, RateCard, RateItem } from '../lib/api';

// Complete list of all countries with flags, sorted alphabetically
const COUNTRIES = [
  { name: 'AFGHANISTAN', flag: '🇦🇫' },
  { name: 'ALBANIA', flag: '🇦🇱' },
  { name: 'ALGERIA', flag: '🇩🇿' },
  { name: 'ANDORRA', flag: '🇦🇩' },
  { name: 'ANGOLA', flag: '🇦🇴' },
  { name: 'ANTIGUA AND BARBUDA', flag: '🇦🇬' },
  { name: 'ARGENTINA', flag: '🇦🇷' },
  { name: 'ARMENIA', flag: '🇦🇲' },
  { name: 'AUSTRALIA', flag: '🇦🇺' },
  { name: 'AUSTRIA', flag: '🇦🇹' },
  { name: 'AZERBAIJAN', flag: '🇦🇿' },
  { name: 'BAHAMAS', flag: '🇧🇸' },
  { name: 'BAHRAIN', flag: '🇧🇭' },
  { name: 'BANGLADESH', flag: '🇧🇩' },
  { name: 'BARBADOS', flag: '🇧🇧' },
  { name: 'BELARUS', flag: '🇧🇾' },
  { name: 'BELGIUM', flag: '🇧🇪' },
  { name: 'BELIZE', flag: '🇧🇿' },
  { name: 'BENIN', flag: '🇧🇯' },
  { name: 'BHUTAN', flag: '🇧🇹' },
  { name: 'BOLIVIA', flag: '🇧🇴' },
  { name: 'BOSNIA AND HERZEGOVINA', flag: '🇧🇦' },
  { name: 'BOTSWANA', flag: '🇧🇼' },
  { name: 'BRAZIL', flag: '🇧🇷' },
  { name: 'BRUNEI', flag: '🇧🇳' },
  { name: 'BULGARIA', flag: '🇧🇬' },
  { name: 'BURKINA FASO', flag: '🇧🇫' },
  { name: 'BURUNDI', flag: '🇧🇮' },
  { name: 'CAMBODIA', flag: '🇰🇭' },
  { name: 'CAMEROON', flag: '🇨🇲' },
  { name: 'CANADA', flag: '🇨🇦' },
  { name: 'CAPE VERDE', flag: '🇨🇻' },
  { name: 'CENTRAL AFRICAN REPUBLIC', flag: '🇨🇫' },
  { name: 'CHAD', flag: '🇹🇩' },
  { name: 'CHILE', flag: '🇨🇱' },
  { name: 'CHINA', flag: '🇨🇳' },
  { name: 'COLOMBIA', flag: '🇨🇴' },
  { name: 'COMOROS', flag: '🇰🇲' },
  { name: 'CONGO', flag: '🇨🇬' },
  { name: 'COSTA RICA', flag: '🇨🇷' },
  { name: 'CROATIA', flag: '🇭🇷' },
  { name: 'CUBA', flag: '🇨🇺' },
  { name: 'CYPRUS', flag: '🇨🇾' },
  { name: 'CZECH REPUBLIC', flag: '🇨🇿' },
  { name: 'DENMARK', flag: '🇩🇰' },
  { name: 'DJIBOUTI', flag: '🇩🇯' },
  { name: 'DOMINICA', flag: '🇩🇲' },
  { name: 'DOMINICAN REPUBLIC', flag: '🇩🇴' },
  { name: 'EAST TIMOR', flag: '🇹🇱' },
  { name: 'ECUADOR', flag: '🇪🇨' },
  { name: 'EGYPT', flag: '🇪🇬' },
  { name: 'EL SALVADOR', flag: '🇸🇻' },
  { name: 'EQUATORIAL GUINEA', flag: '🇬🇶' },
  { name: 'ERITREA', flag: '🇪🇷' },
  { name: 'ESTONIA', flag: '🇪🇪' },
  { name: 'ESWATINI', flag: '🇸🇿' },
  { name: 'ETHIOPIA', flag: '🇪🇹' },
  { name: 'FIJI', flag: '🇫🇯' },
  { name: 'FINLAND', flag: '🇫🇮' },
  { name: 'FRANCE', flag: '🇫🇷' },
  { name: 'GABON', flag: '🇬🇦' },
  { name: 'GAMBIA', flag: '🇬🇲' },
  { name: 'GEORGIA', flag: '🇬🇪' },
  { name: 'GERMANY', flag: '🇩🇪' },
  { name: 'GHANA', flag: '🇬🇭' },
  { name: 'GREECE', flag: '🇬🇷' },
  { name: 'GRENADA', flag: '🇬🇩' },
  { name: 'GUATEMALA', flag: '🇬🇹' },
  { name: 'GUINEA', flag: '🇬🇳' },
  { name: 'GUINEA-BISSAU', flag: '🇬🇼' },
  { name: 'GUYANA', flag: '🇬🇾' },
  { name: 'HAITI', flag: '🇭🇹' },
  { name: 'HONDURAS', flag: '🇭🇳' },
  { name: 'HUNGARY', flag: '🇭🇺' },
  { name: 'ICELAND', flag: '🇮🇸' },
  { name: 'INDIA', flag: '🇮🇳' },
  { name: 'INDONESIA', flag: '🇮🇩' },
  { name: 'IRAN', flag: '🇮🇷' },
  { name: 'IRAQ', flag: '🇮🇶' },
  { name: 'IRELAND', flag: '🇮🇪' },
  { name: 'ISRAEL', flag: '🇮🇱' },
  { name: 'ITALY', flag: '🇮🇹' },
  { name: 'IVORY COAST', flag: '🇨🇮' },
  { name: 'JAMAICA', flag: '🇯🇲' },
  { name: 'JAPAN', flag: '🇯🇵' },
  { name: 'JORDAN', flag: '🇯🇴' },
  { name: 'KAZAKHSTAN', flag: '🇰🇿' },
  { name: 'KENYA', flag: '🇰🇪' },
  { name: 'KIRIBATI', flag: '🇰🇮' },
  { name: 'KOSOVO', flag: '🇽🇰' },
  { name: 'KUWAIT', flag: '🇰🇼' },
  { name: 'KYRGYZSTAN', flag: '🇰🇬' },
  { name: 'LAOS', flag: '🇱🇦' },
  { name: 'LATVIA', flag: '🇱🇻' },
  { name: 'LEBANON', flag: '🇱🇧' },
  { name: 'LESOTHO', flag: '🇱🇸' },
  { name: 'LIBERIA', flag: '🇱🇷' },
  { name: 'LIBYA', flag: '🇱🇾' },
  { name: 'LIECHTENSTEIN', flag: '🇱🇮' },
  { name: 'LITHUANIA', flag: '🇱🇹' },
  { name: 'LUXEMBOURG', flag: '🇱🇺' },
  { name: 'MADAGASCAR', flag: '🇲🇬' },
  { name: 'MALAWI', flag: '🇲🇼' },
  { name: 'MALAYSIA', flag: '🇲🇾' },
  { name: 'MALDIVES', flag: '🇲🇻' },
  { name: 'MALI', flag: '🇲🇱' },
  { name: 'MALTA', flag: '🇲🇹' },
  { name: 'MARSHALL ISLANDS', flag: '🇲🇭' },
  { name: 'MAURITANIA', flag: '🇲🇷' },
  { name: 'MAURITIUS', flag: '🇲🇺' },
  { name: 'MEXICO', flag: '🇲🇽' },
  { name: 'MICRONESIA', flag: '🇫🇲' },
  { name: 'MOLDOVA', flag: '🇲🇩' },
  { name: 'MONACO', flag: '🇲🇨' },
  { name: 'MONGOLIA', flag: '🇲🇳' },
  { name: 'MONTENEGRO', flag: '🇲🇪' },
  { name: 'MOROCCO', flag: '🇲🇦' },
  { name: 'MOZAMBIQUE', flag: '🇲🇿' },
  { name: 'MYANMAR', flag: '🇲🇲' },
  { name: 'NAMIBIA', flag: '🇳🇦' },
  { name: 'NAURU', flag: '🇳🇷' },
  { name: 'NEPAL', flag: '🇳🇵' },
  { name: 'NETHERLANDS', flag: '🇳🇱' },
  { name: 'NEW ZEALAND', flag: '🇳🇿' },
  { name: 'NICARAGUA', flag: '🇳🇮' },
  { name: 'NIGER', flag: '🇳🇪' },
  { name: 'NIGERIA', flag: '🇳🇬' },
  { name: 'NORTH KOREA', flag: '🇰🇵' },
  { name: 'NORTH MACEDONIA', flag: '🇲🇰' },
  { name: 'NORWAY', flag: '🇳🇴' },
  { name: 'OMAN', flag: '🇴🇲' },
  { name: 'PAKISTAN', flag: '🇵🇰' },
  { name: 'PALAU', flag: '🇵🇼' },
  { name: 'PALESTINE', flag: '🇵🇸' },
  { name: 'PANAMA', flag: '🇵🇦' },
  { name: 'PAPUA NEW GUINEA', flag: '🇵🇬' },
  { name: 'PARAGUAY', flag: '🇵🇾' },
  { name: 'PERU', flag: '🇵🇪' },
  { name: 'PHILIPPINES', flag: '🇵🇭' },
  { name: 'POLAND', flag: '🇵🇱' },
  { name: 'PORTUGAL', flag: '🇵🇹' },
  { name: 'QATAR', flag: '🇶🇦' },
  { name: 'ROMANIA', flag: '🇷🇴' },
  { name: 'RUSSIA', flag: '🇷🇺' },
  { name: 'RWANDA', flag: '🇷🇼' },
  { name: 'SAINT KITTS AND NEVIS', flag: '🇰🇳' },
  { name: 'SAINT LUCIA', flag: '🇱🇨' },
  { name: 'SAINT VINCENT AND THE GRENADINES', flag: '🇻🇨' },
  { name: 'SAMOA', flag: '🇼🇸' },
  { name: 'SAN MARINO', flag: '🇸🇲' },
  { name: 'SAO TOME AND PRINCIPE', flag: '🇸🇹' },
  { name: 'SAUDI ARABIA', flag: '🇸🇦' },
  { name: 'SENEGAL', flag: '🇸🇳' },
  { name: 'SERBIA', flag: '🇷🇸' },
  { name: 'SEYCHELLES', flag: '🇸🇨' },
  { name: 'SIERRA LEONE', flag: '🇸🇱' },
  { name: 'SINGAPORE', flag: '🇸🇬' },
  { name: 'SLOVAKIA', flag: '🇸🇰' },
  { name: 'SLOVENIA', flag: '🇸🇮' },
  { name: 'SOLOMON ISLANDS', flag: '🇸🇧' },
  { name: 'SOMALIA', flag: '🇸🇴' },
  { name: 'SOUTH AFRICA', flag: '🇿🇦' },
  { name: 'SOUTH KOREA', flag: '🇰🇷' },
  { name: 'SOUTH SUDAN', flag: '🇸🇸' },
  { name: 'SPAIN', flag: '🇪🇸' },
  { name: 'SRI LANKA', flag: '🇱🇰' },
  { name: 'SUDAN', flag: '🇸🇩' },
  { name: 'SURINAME', flag: '🇸🇷' },
  { name: 'SWEDEN', flag: '🇸🇪' },
  { name: 'SWITZERLAND', flag: '🇨🇭' },
  { name: 'SYRIA', flag: '🇸🇾' },
  { name: 'TAIWAN', flag: '🇹🇼' },
  { name: 'TAJIKISTAN', flag: '🇹🇯' },
  { name: 'TANZANIA', flag: '🇹🇿' },
  { name: 'THAILAND', flag: '🇹🇭' },
  { name: 'TOGO', flag: '🇹🇬' },
  { name: 'TONGA', flag: '🇹🇴' },
  { name: 'TRINIDAD AND TOBAGO', flag: '🇹🇹' },
  { name: 'TUNISIA', flag: '🇹🇳' },
  { name: 'TURKEY', flag: '🇹🇷' },
  { name: 'TURKMENISTAN', flag: '🇹🇲' },
  { name: 'TUVALU', flag: '🇹🇻' },
  { name: 'UGANDA', flag: '🇺🇬' },
  { name: 'UKRAINE', flag: '🇺🇦' },
  { name: 'UNITED ARAB EMIRATES', flag: '🇦🇪' },
  { name: 'UNITED KINGDOM', flag: '🇬🇧' },
  { name: 'UNITED STATES', flag: '🇺🇸' },
  { name: 'URUGUAY', flag: '🇺🇾' },
  { name: 'UZBEKISTAN', flag: '🇺🇿' },
  { name: 'VANUATU', flag: '🇻🇺' },
  { name: 'VATICAN CITY', flag: '🇻🇦' },
  { name: 'VENEZUELA', flag: '🇻🇪' },
  { name: 'VIETNAM', flag: '🇻🇳' },
  { name: 'YEMEN', flag: '🇾🇪' },
  { name: 'ZAMBIA', flag: '🇿🇲' },
  { name: 'ZIMBABWE', flag: '🇿🇼' },
].sort((a, b) => a.name.localeCompare(b.name));

const SERVICE_TYPES = [
  'Air Import', 'Sea Import', 'Air Export', 'Air Cargo', 'Express Service'
];

const MODES_OF_SHIPMENT = [
  'AIR', 'SEA', 'OCEAN CONSOLIDATED', 'AIR FLYER', 'FULL CONTAINER LOAD'
];

const AdminRatesPage = () => {
  const [rateCards, setRateCards] = useState<RateCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState<RateCard | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    origin_country: '',
    destination_country: '',
    is_two_way: false,
    service_type: '',
    mode_of_shipment: '',
    rate_items: [] as RateItem[],
    exchange_rate: '',
    validity_period: '',
    notes: '',
    is_active: true,
    display_order: 0
  });

  useEffect(() => {
    loadRateCards();
  }, []);

  const loadRateCards = async () => {
    try {
      setLoading(true);
      const cards = await rateCardAPI.getAllRateCardsAdmin();
      setRateCards(cards);
    } catch (error) {
      console.error('Error loading rate cards:', error);
      showMessage('error', 'Failed to load rate cards');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      origin_country: '',
      destination_country: '',
      is_two_way: false,
      service_type: '',
      mode_of_shipment: '',
      rate_items: [],
      exchange_rate: '',
      validity_period: '',
      notes: '',
      is_active: true,
      display_order: 0
    });
    setEditingCard(null);
    setShowForm(false);
  };

  const handleEdit = (card: RateCard) => {
    setEditingCard(card);
    setFormData({
      title: card.title,
      description: card.description || '',
      origin_country: card.origin_country,
      destination_country: card.destination_country,
      is_two_way: card.is_two_way,
      service_type: card.service_type,
      mode_of_shipment: card.mode_of_shipment,
      rate_items: card.rate_items || [],
      exchange_rate: card.exchange_rate?.toString() || '',
      validity_period: card.validity_period || '',
      notes: card.notes || '',
      is_active: card.is_active ?? true,
      display_order: card.display_order
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this rate card?')) {
      return;
    }

    try {
      await rateCardAPI.deleteRateCard(id);
      showMessage('success', 'Rate card deleted successfully');
      loadRateCards();
    } catch (error) {
      console.error('Error deleting rate card:', error);
      showMessage('error', 'Failed to delete rate card');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const submitData = {
        ...formData,
        exchange_rate: formData.exchange_rate ? parseFloat(formData.exchange_rate) : undefined,
        rate_items: formData.rate_items
      };

      if (editingCard) {
        await rateCardAPI.updateRateCard(editingCard.id, submitData);
        showMessage('success', 'Rate card updated successfully');
      } else {
        await rateCardAPI.createRateCard(submitData as any);
        showMessage('success', 'Rate card created successfully');
      }

      resetForm();
      loadRateCards();
    } catch (error: any) {
      console.error('Error saving rate card:', error);
      showMessage('error', error.message || 'Failed to save rate card');
    }
  };

  const addRateItem = () => {
    setFormData({
      ...formData,
      rate_items: [
        ...formData.rate_items,
        {
          route: '',
          weight: '',
          country: formData.origin_country || '',
          amount_per_kg: '',
          mode_of_shipment: formData.mode_of_shipment || '',
          delivery_timeline: ''
        }
      ]
    });
  };

  const updateRateItem = (index: number, field: keyof RateItem, value: string) => {
    const updated = [...formData.rate_items];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, rate_items: updated });
  };

  const removeRateItem = (index: number) => {
    setFormData({
      ...formData,
      rate_items: formData.rate_items.filter((_, i) => i !== index)
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin - Rate Cards Management</h1>
            <p className="text-xl text-gray-600">Create and manage shipping rate cards</p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>New Rate Card</span>
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
            message.type === 'success'
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckIcon className="h-5 w-5" />
            ) : (
              <XMarkIcon className="h-5 w-5" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingCard ? 'Edit Rate Card' : 'Create New Rate Card'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Type *
                    </label>
                    <select
                      value={formData.service_type}
                      onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select service type</option>
                      {SERVICE_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Brief description of the rate card"
                  />
                </div>

                {/* Countries */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Origin Country *
                    </label>
                    <select
                      value={formData.origin_country}
                      onChange={(e) => setFormData({ ...formData, origin_country: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select origin country</option>
                      {COUNTRIES.map(country => (
                        <option key={country.name} value={country.name}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Direction
                      </label>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={!formData.is_two_way}
                            onChange={() => setFormData({ ...formData, is_two_way: false })}
                            className="text-primary-600"
                          />
                          <ArrowRightIcon className="h-5 w-5 text-gray-600" />
                          <span className="text-sm">One Way</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={formData.is_two_way}
                            onChange={() => setFormData({ ...formData, is_two_way: true })}
                            className="text-primary-600"
                          />
                          <ArrowsRightLeftIcon className="h-5 w-5 text-gray-600" />
                          <span className="text-sm">Two Way</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination Country *
                    </label>
                    <select
                      value={formData.destination_country}
                      onChange={(e) => setFormData({ ...formData, destination_country: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select destination country</option>
                      {COUNTRIES.map(country => (
                        <option key={country.name} value={country.name}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Shipment Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mode of Shipment *
                    </label>
                    <select
                      value={formData.mode_of_shipment}
                      onChange={(e) => setFormData({ ...formData, mode_of_shipment: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select mode</option>
                      {MODES_OF_SHIPMENT.map(mode => (
                        <option key={mode} value={mode}>{mode}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={formData.display_order}
                      onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Exchange Rate & Validity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Exchange Rate ($1 = ? NGN)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.exchange_rate}
                      onChange={(e) => setFormData({ ...formData, exchange_rate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="e.g., 1484"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Validity Period
                    </label>
                    <input
                      type="text"
                      value={formData.validity_period}
                      onChange={(e) => setFormData({ ...formData, validity_period: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="e.g., 4TH WEEK OF NOV, 2025"
                    />
                  </div>
                </div>

                {/* Rate Items */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Rate Items
                    </label>
                    <button
                      type="button"
                      onClick={addRateItem}
                      className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
                    >
                      <PlusIcon className="h-4 w-4" />
                      <span>Add Rate Item</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {formData.rate_items.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-semibold text-gray-700">Item {index + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeRateItem(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Route</label>
                            <input
                              type="text"
                              value={item.route || ''}
                              onChange={(e) => updateRateItem(index, 'route', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                              placeholder="e.g., GUANGZHOU"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Weight</label>
                            <input
                              type="text"
                              value={item.weight || ''}
                              onChange={(e) => updateRateItem(index, 'weight', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                              placeholder="e.g., 1 CBM"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Country *</label>
                            <select
                              value={item.country}
                              onChange={(e) => updateRateItem(index, 'country', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                              required
                            >
                              <option value="">Select country</option>
                              {COUNTRIES.map(country => (
                                <option key={country.name} value={country.name}>
                                  {country.flag} {country.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Amount/KG *</label>
                            <input
                              type="text"
                              value={item.amount_per_kg}
                              onChange={(e) => updateRateItem(index, 'amount_per_kg', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                              placeholder="e.g., $11 or TBA"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Mode of Shipment</label>
                            <input
                              type="text"
                              value={item.mode_of_shipment}
                              onChange={(e) => updateRateItem(index, 'mode_of_shipment', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Delivery Timeline *</label>
                            <input
                              type="text"
                              value={item.delivery_timeline}
                              onChange={(e) => updateRateItem(index, 'delivery_timeline', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                              placeholder="e.g., 7-10 WORKING DAYS"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Additional notes or information about this rate card"
                  />
                </div>

                {/* Active Status */}
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                    Active (visible to customers)
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex space-x-4 pt-4 border-t">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    {editingCard ? 'Update Rate Card' : 'Create Rate Card'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Rate Cards List */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">Rate Cards ({rateCards.length})</h2>
          </div>

          {rateCards.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">No rate cards found. Create your first rate card to get started.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Route
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Order
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {rateCards.map((card) => (
                    <tr key={card.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{card.title}</div>
                        <div className="text-xs text-gray-500">
                          {card.origin_country} {card.is_two_way ? '↔' : '→'} {card.destination_country}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {card.mode_of_shipment}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {card.service_type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          card.is_active
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {card.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {card.display_order}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(card)}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <PencilIcon className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(card.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminRatesPage;

