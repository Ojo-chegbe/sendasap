import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';
import { RateCard, RateItem, rateCardAPI } from '../lib/api';

const FALLBACK_RATES: RateCard[] = [
  { id: -1, title: 'Normal Air (GZ)', description: 'Standard air shipping from Guangzhou.', origin_country: 'CHINA', destination_country: 'NIGERIA', is_two_way: false, service_type: 'Shipping', mode_of_shipment: 'Normal Air (GZ)', rate_items: [{ country: 'CHINA', amount_per_kg: '9.6 USD', mode_of_shipment: 'Normal Air (GZ)', delivery_timeline: '6-8 days', item_name: 'Normal Air (GZ)', timeline: '6-8 days', rate: '9.6 USD', customs: '1050 NGN', unit: 'per kg', notes: '' }], display_order: 1, created_at: '', updated_at: '' },
  { id: -2, title: 'Sensitive Air (HK)', description: 'Sensitive goods air shipping via Hong Kong.', origin_country: 'CHINA', destination_country: 'NIGERIA', is_two_way: false, service_type: 'Shipping', mode_of_shipment: 'Sensitive Air (HK)', rate_items: [{ country: 'CHINA', amount_per_kg: '11 USD', mode_of_shipment: 'Sensitive Air (HK)', delivery_timeline: '21 days', item_name: 'Sensitive Air (HK)', timeline: '21 days', rate: '11 USD', customs: '1050 NGN', unit: 'per kg', notes: '' }], display_order: 2, created_at: '', updated_at: '' },
  { id: -3, title: 'Passenger Express', description: 'Fast passenger-based express route.', origin_country: 'CHINA', destination_country: 'NIGERIA', is_two_way: false, service_type: 'Shipping', mode_of_shipment: 'Passenger Express', rate_items: [{ country: 'CHINA', amount_per_kg: '15 USD', mode_of_shipment: 'Passenger Express', delivery_timeline: '48 hours', item_name: 'Passenger Express', timeline: '48 hours', rate: '15 USD', customs: '1500 NGN', unit: 'per kg', notes: '' }], display_order: 3, created_at: '', updated_at: '' },
  { id: -4, title: 'Passenger Gadget Express', description: 'Gadget-focused passenger express pricing.', origin_country: 'CHINA', destination_country: 'NIGERIA', is_two_way: false, service_type: 'Shipping', mode_of_shipment: 'Passenger Gadget Express', rate_items: [{ country: 'CHINA', amount_per_kg: '35000 NGN', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'Brand new phones in a pack', timeline: '', rate: '35000 NGN', customs: '', unit: 'per piece', notes: '' }, { country: 'CHINA', amount_per_kg: '23000 NGN', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'Used phones not in pack', timeline: '', rate: '23000 NGN', customs: '', unit: 'per piece', notes: '' }, { country: 'CHINA', amount_per_kg: '30000 NGN', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'iPads / Tablets', timeline: '', rate: '30000 NGN', customs: '', unit: 'per piece', notes: '' }, { country: 'CHINA', amount_per_kg: '45000 NGN', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'Laptops not in pack', timeline: '', rate: '45000 NGN', customs: '', unit: 'per piece', notes: '' }, { country: 'CHINA', amount_per_kg: '15 USD', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'Laptops in pack', timeline: '', rate: '15 USD', customs: '1500 NGN', unit: 'per kg', notes: '' }, { country: 'CHINA', amount_per_kg: '+8000 NGN', mode_of_shipment: 'Passenger Gadget Express', delivery_timeline: '', item_name: 'New-release iPhone / Samsung models', timeline: '', rate: '+8000 NGN', customs: '', unit: 'per piece', notes: 'Surcharge' }], display_order: 4, created_at: '', updated_at: '' }
];

type NormalizedLine = {
  item_name: string;
  timeline: string;
  rate: string;
  customs: string;
  unit: string;
  notes: string;
};

const normalizeItem = (item: RateItem): NormalizedLine => ({
  item_name: item.item_name || item.route || 'Rate Line',
  timeline: item.timeline || item.delivery_timeline || '',
  rate: String(item.rate || item.amount_per_kg || ''),
  customs: item.customs ? String(item.customs) : '',
  unit: item.unit || '',
  notes: item.notes || ''
});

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
      setRateCards(cards.length > 0 ? cards : FALLBACK_RATES);
    } catch (err) {
      console.error(err);
      setError('Failed to load rates. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-50 p-8">Loading rates...</div>;
  if (error) return <div className="min-h-screen bg-gray-50 p-8 text-red-700">{error}</div>;

  if (selectedCard) {
    const lines = (selectedCard.rate_items || []).map(normalizeItem);
    return (
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-5xl mx-auto px-4">
          <button onClick={() => setSelectedCard(null)} className="mb-5 flex items-center text-primary-700">
            <ChevronLeftIcon className="h-5 w-5 mr-1" /> Back to all rates
          </button>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedCard.title}</h1>
            {selectedCard.description && <p className="text-gray-600 mb-6">{selectedCard.description}</p>}

            <div className="space-y-3">
              {lines.map((line, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="font-semibold text-gray-900">{line.item_name}</div>
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-5 gap-2 text-sm">
                    <div><span className="text-gray-500">Rate:</span> <span className="font-semibold text-primary-700">{line.rate}</span></div>
                    <div><span className="text-gray-500">Customs:</span> <span className="font-semibold text-gray-800">{line.customs || '-'}</span></div>
                    <div><span className="text-gray-500">Unit:</span> <span className="text-gray-800">{line.unit || '-'}</span></div>
                    <div><span className="text-gray-500">Timeline:</span> <span className="text-gray-800">{line.timeline || '-'}</span></div>
                    <div><span className="text-gray-500">Notes:</span> <span className="text-gray-800">{line.notes || '-'}</span></div>
                  </div>
                </div>
              ))}
              {lines.length === 0 && <p className="text-gray-500">No pricing lines yet.</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shipping Rates</h1>
          <p className="text-gray-600">Select a service to see full pricing details.</p>
        </div>

        {rateCards.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500">
            No rates available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rateCards.map((card) => (
              <button
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className="text-left bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-400 transition-colors"
              >
                <h2 className="text-xl font-semibold text-gray-900">{card.title}</h2>
                {card.description && <p className="text-sm text-gray-600 mt-2">{card.description}</p>}
                <p className="text-sm text-primary-700 mt-3">{card.rate_items?.length || 0} pricing lines</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RatesPage;
