import React, { useState, useEffect } from 'react';
import { ArrowRightIcon, ArrowsRightLeftIcon, ChevronLeftIcon } from '@heroicons/react/24/outline';
import { rateCardAPI, RateCard } from '../lib/api';

// Complete country flag emojis mapping
const COUNTRY_FLAGS: Record<string, string> = {
  'AFGHANISTAN': '🇦🇫',
  'ALBANIA': '🇦🇱',
  'ALGERIA': '🇩🇿',
  'ANDORRA': '🇦🇩',
  'ANGOLA': '🇦🇴',
  'ANTIGUA AND BARBUDA': '🇦🇬',
  'ARGENTINA': '🇦🇷',
  'ARMENIA': '🇦🇲',
  'AUSTRALIA': '🇦🇺',
  'AUSTRIA': '🇦🇹',
  'AZERBAIJAN': '🇦🇿',
  'BAHAMAS': '🇧🇸',
  'BAHRAIN': '🇧🇭',
  'BANGLADESH': '🇧🇩',
  'BARBADOS': '🇧🇧',
  'BELARUS': '🇧🇾',
  'BELGIUM': '🇧🇪',
  'BELIZE': '🇧🇿',
  'BENIN': '🇧🇯',
  'BHUTAN': '🇧🇹',
  'BOLIVIA': '🇧🇴',
  'BOSNIA AND HERZEGOVINA': '🇧🇦',
  'BOTSWANA': '🇧🇼',
  'BRAZIL': '🇧🇷',
  'BRUNEI': '🇧🇳',
  'BULGARIA': '🇧🇬',
  'BURKINA FASO': '🇧🇫',
  'BURUNDI': '🇧🇮',
  'CAMBODIA': '🇰🇭',
  'CAMEROON': '🇨🇲',
  'CANADA': '🇨🇦',
  'CAPE VERDE': '🇨🇻',
  'CENTRAL AFRICAN REPUBLIC': '🇨🇫',
  'CHAD': '🇹🇩',
  'CHILE': '🇨🇱',
  'CHINA': '🇨🇳',
  'COLOMBIA': '🇨🇴',
  'COMOROS': '🇰🇲',
  'CONGO': '🇨🇬',
  'COSTA RICA': '🇨🇷',
  'CROATIA': '🇭🇷',
  'CUBA': '🇨🇺',
  'CYPRUS': '🇨🇾',
  'CZECH REPUBLIC': '🇨🇿',
  'DENMARK': '🇩🇰',
  'DJIBOUTI': '🇩🇯',
  'DOMINICA': '🇩🇲',
  'DOMINICAN REPUBLIC': '🇩🇴',
  'EAST TIMOR': '🇹🇱',
  'ECUADOR': '🇪🇨',
  'EGYPT': '🇪🇬',
  'EL SALVADOR': '🇸🇻',
  'EQUATORIAL GUINEA': '🇬🇶',
  'ERITREA': '🇪🇷',
  'ESTONIA': '🇪🇪',
  'ESWATINI': '🇸🇿',
  'ETHIOPIA': '🇪🇹',
  'FIJI': '🇫🇯',
  'FINLAND': '🇫🇮',
  'FRANCE': '🇫🇷',
  'GABON': '🇬🇦',
  'GAMBIA': '🇬🇲',
  'GEORGIA': '🇬🇪',
  'GERMANY': '🇩🇪',
  'GHANA': '🇬🇭',
  'GREECE': '🇬🇷',
  'GRENADA': '🇬🇩',
  'GUATEMALA': '🇬🇹',
  'GUINEA': '🇬🇳',
  'GUINEA-BISSAU': '🇬🇼',
  'GUYANA': '🇬🇾',
  'HAITI': '🇭🇹',
  'HONDURAS': '🇭🇳',
  'HUNGARY': '🇭🇺',
  'ICELAND': '🇮🇸',
  'INDIA': '🇮🇳',
  'INDONESIA': '🇮🇩',
  'IRAN': '🇮🇷',
  'IRAQ': '🇮🇶',
  'IRELAND': '🇮🇪',
  'ISRAEL': '🇮🇱',
  'ITALY': '🇮🇹',
  'IVORY COAST': '🇨🇮',
  'JAMAICA': '🇯🇲',
  'JAPAN': '🇯🇵',
  'JORDAN': '🇯🇴',
  'KAZAKHSTAN': '🇰🇿',
  'KENYA': '🇰🇪',
  'KIRIBATI': '🇰🇮',
  'KOSOVO': '🇽🇰',
  'KUWAIT': '🇰🇼',
  'KYRGYZSTAN': '🇰🇬',
  'LAOS': '🇱🇦',
  'LATVIA': '🇱🇻',
  'LEBANON': '🇱🇧',
  'LESOTHO': '🇱🇸',
  'LIBERIA': '🇱🇷',
  'LIBYA': '🇱🇾',
  'LIECHTENSTEIN': '🇱🇮',
  'LITHUANIA': '🇱🇹',
  'LUXEMBOURG': '🇱🇺',
  'MADAGASCAR': '🇲🇬',
  'MALAWI': '🇲🇼',
  'MALAYSIA': '🇲🇾',
  'MALDIVES': '🇲🇻',
  'MALI': '🇲🇱',
  'MALTA': '🇲🇹',
  'MARSHALL ISLANDS': '🇲🇭',
  'MAURITANIA': '🇲🇷',
  'MAURITIUS': '🇲🇺',
  'MEXICO': '🇲🇽',
  'MICRONESIA': '🇫🇲',
  'MOLDOVA': '🇲🇩',
  'MONACO': '🇲🇨',
  'MONGOLIA': '🇲🇳',
  'MONTENEGRO': '🇲🇪',
  'MOROCCO': '🇲🇦',
  'MOZAMBIQUE': '🇲🇿',
  'MYANMAR': '🇲🇲',
  'NAMIBIA': '🇳🇦',
  'NAURU': '🇳🇷',
  'NEPAL': '🇳🇵',
  'NETHERLANDS': '🇳🇱',
  'NEW ZEALAND': '🇳🇿',
  'NICARAGUA': '🇳🇮',
  'NIGER': '🇳🇪',
  'NIGERIA': '🇳🇬',
  'NORTH KOREA': '🇰🇵',
  'NORTH MACEDONIA': '🇲🇰',
  'NORWAY': '🇳🇴',
  'OMAN': '🇴🇲',
  'PAKISTAN': '🇵🇰',
  'PALAU': '🇵🇼',
  'PALESTINE': '🇵🇸',
  'PANAMA': '🇵🇦',
  'PAPUA NEW GUINEA': '🇵🇬',
  'PARAGUAY': '🇵🇾',
  'PERU': '🇵🇪',
  'PHILIPPINES': '🇵🇭',
  'POLAND': '🇵🇱',
  'PORTUGAL': '🇵🇹',
  'QATAR': '🇶🇦',
  'ROMANIA': '🇷🇴',
  'RUSSIA': '🇷🇺',
  'RWANDA': '🇷🇼',
  'SAINT KITTS AND NEVIS': '🇰🇳',
  'SAINT LUCIA': '🇱🇨',
  'SAINT VINCENT AND THE GRENADINES': '🇻🇨',
  'SAMOA': '🇼🇸',
  'SAN MARINO': '🇸🇲',
  'SAO TOME AND PRINCIPE': '🇸🇹',
  'SAUDI ARABIA': '🇸🇦',
  'SENEGAL': '🇸🇳',
  'SERBIA': '🇷🇸',
  'SEYCHELLES': '🇸🇨',
  'SIERRA LEONE': '🇸🇱',
  'SINGAPORE': '🇸🇬',
  'SLOVAKIA': '🇸🇰',
  'SLOVENIA': '🇸🇮',
  'SOLOMON ISLANDS': '🇸🇧',
  'SOMALIA': '🇸🇴',
  'SOUTH AFRICA': '🇿🇦',
  'SOUTH KOREA': '🇰🇷',
  'SOUTH SUDAN': '🇸🇸',
  'SPAIN': '🇪🇸',
  'SRI LANKA': '🇱🇰',
  'SUDAN': '🇸🇩',
  'SURINAME': '🇸🇷',
  'SWEDEN': '🇸🇪',
  'SWITZERLAND': '🇨🇭',
  'SYRIA': '🇸🇾',
  'TAIWAN': '🇹🇼',
  'TAJIKISTAN': '🇹🇯',
  'TANZANIA': '🇹🇿',
  'THAILAND': '🇹🇭',
  'TOGO': '🇹🇬',
  'TONGA': '🇹🇴',
  'TRINIDAD AND TOBAGO': '🇹🇹',
  'TUNISIA': '🇹🇳',
  'TURKEY': '🇹🇷',
  'TURKMENISTAN': '🇹🇲',
  'TUVALU': '🇹🇻',
  'UGANDA': '🇺🇬',
  'UKRAINE': '🇺🇦',
  'UNITED ARAB EMIRATES': '🇦🇪',
  'UNITED KINGDOM': '🇬🇧',
  'UNITED STATES': '🇺🇸',
  'URUGUAY': '🇺🇾',
  'UZBEKISTAN': '🇺🇿',
  'VANUATU': '🇻🇺',
  'VATICAN CITY': '🇻🇦',
  'VENEZUELA': '🇻🇪',
  'VIETNAM': '🇻🇳',
  'YEMEN': '🇾🇪',
  'ZAMBIA': '🇿🇲',
  'ZIMBABWE': '🇿🇼',
  // Common aliases
  'US': '🇺🇸',
  'USA': '🇺🇸',
  'UK': '🇬🇧',
  'UAE': '🇦🇪',
};

const RatesPage = () => {
  const [rateCards, setRateCards] = useState<RateCard[]>([]);
  const [selectedCard, setSelectedCard] = useState<RateCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRateCards();
  }, []);

  const loadRateCards = async () => {
    try {
      setLoading(true);
      const cards = await rateCardAPI.getAllRateCards();
      setRateCards(cards);
    } catch (err) {
      console.error('Error loading rate cards:', err);
      setError('Failed to load rate cards. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const getCountryFlag = (country: string): string => {
    const upperCountry = country.toUpperCase().trim();
    return COUNTRY_FLAGS[upperCountry] || '🌍';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (selectedCard) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSelectedCard(null)}
            className="mb-6 flex items-center text-primary-700 hover:text-primary-900 font-medium transition-colors"
          >
            <ChevronLeftIcon className="h-5 w-5 mr-1" />
            Back to Rate Cards
          </button>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-4xl">{getCountryFlag(selectedCard.origin_country)}</span>
                    <span className="text-lg font-semibold text-gray-700">{selectedCard.origin_country}</span>
                  </div>
                  {selectedCard.is_two_way ? (
                    <ArrowsRightLeftIcon className="h-8 w-8 text-primary-600" />
                  ) : (
                    <ArrowRightIcon className="h-8 w-8 text-primary-600" />
                  )}
                  <div className="flex items-center space-x-2">
                    <span className="text-4xl">{getCountryFlag(selectedCard.destination_country)}</span>
                    <span className="text-lg font-semibold text-gray-700">{selectedCard.destination_country}</span>
                  </div>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">{selectedCard.title}</h1>
              {selectedCard.description && (
                <p className="text-gray-600 text-center">{selectedCard.description}</p>
              )}
            </div>

            {/* Meta Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 pb-8 border-b">
              {selectedCard.validity_period && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-1">Validity Period</p>
                  <p className="font-semibold text-gray-900">{selectedCard.validity_period}</p>
                </div>
              )}
              {selectedCard.exchange_rate && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-1">Exchange Rate</p>
                  <p className="font-semibold text-gray-900">$1 = ₦{selectedCard.exchange_rate}</p>
                </div>
              )}
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-1">Last Updated</p>
                <p className="font-semibold text-gray-900">{formatDate(selectedCard.updated_at)}</p>
              </div>
            </div>

            {/* Rate Items Table */}
            {selectedCard.rate_items && selectedCard.rate_items.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Rate Details</h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-primary-50">
                        {selectedCard.rate_items[0].route && (
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                            Route
                          </th>
                        )}
                        {selectedCard.rate_items[0].weight && (
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                            Weight
                          </th>
                        )}
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                          Country
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                          Amount/KG
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                          Mode of Shipment
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase border border-gray-200">
                          Delivery Timeline
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCard.rate_items.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          {selectedCard.rate_items[0].route && (
                            <td className="px-4 py-3 text-sm text-gray-900 border border-gray-200">
                              {item.route}
                            </td>
                          )}
                          {selectedCard.rate_items[0].weight && (
                            <td className="px-4 py-3 text-sm text-gray-900 border border-gray-200">
                              {item.weight}
                            </td>
                          )}
                          <td className="px-4 py-3 text-sm text-gray-900 border border-gray-200">
                            {item.country}
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold text-primary-700 border border-gray-200">
                            {typeof item.amount_per_kg === 'number' 
                              ? `$${item.amount_per_kg}` 
                              : item.amount_per_kg}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 border border-gray-200">
                            {item.mode_of_shipment}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 border border-gray-200">
                            {item.delivery_timeline}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Notes */}
            {selectedCard.notes && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Notes</h3>
                <p className="text-blue-800 text-sm whitespace-pre-line">{selectedCard.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Shipping Rate Cards
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our competitive shipping rates for various routes and services
          </p>
        </div>

        {/* Rate Cards Grid */}
        {rateCards.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">No rate cards available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rateCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedCard(card)}
              >
                <div className="p-6">
                  {/* Country Icons */}
                  <div className="flex items-center justify-center mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex flex-col items-center">
                        <span className="text-3xl mb-1">{getCountryFlag(card.origin_country)}</span>
                        <span className="text-xs font-semibold text-gray-600">{card.origin_country}</span>
                      </div>
                      {card.is_two_way ? (
                        <ArrowsRightLeftIcon className="h-6 w-6 text-primary-600" />
                      ) : (
                        <ArrowRightIcon className="h-6 w-6 text-primary-600" />
                      )}
                      <div className="flex flex-col items-center">
                        <span className="text-3xl mb-1">{getCountryFlag(card.destination_country)}</span>
                        <span className="text-xs font-semibold text-gray-600">{card.destination_country}</span>
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-3 text-center line-clamp-2">
                    {card.title}
                  </h3>

                  {/* Description */}
                  {card.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {card.description}
                    </p>
                  )}

                  {/* Service Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-4 border-b">
                    <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded">
                      {card.service_type}
                    </span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {card.mode_of_shipment}
                    </span>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                    See Rates
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RatesPage;

