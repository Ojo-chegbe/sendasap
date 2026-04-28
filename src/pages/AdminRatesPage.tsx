import React, { useEffect, useState } from 'react';
import { CheckIcon, PencilIcon, PlusIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { RateCard, RateItem, rateCardAPI } from '../lib/api';

type Message = { type: 'success' | 'error'; text: string } | null;
type RateLine = { item_name: string; timeline: string; rate: string; customs: string; unit: string; notes: string };

const createEmptyLine = (): RateLine => ({ item_name: '', timeline: '', rate: '', customs: '', unit: '', notes: '' });

const STANDARD_RATE_CARDS = [
  {
    title: 'Normal Air (GZ)',
    description: 'Standard air shipping from Guangzhou.',
    display_order: 1,
    rate_items: [{ item_name: 'Normal Air (GZ)', timeline: '6-8 days', rate: '9.6 USD', customs: '1050 NGN', unit: 'per kg', notes: '' }]
  },
  {
    title: 'Sensitive Air (HK)',
    description: 'Sensitive goods air shipping via Hong Kong.',
    display_order: 2,
    rate_items: [{ item_name: 'Sensitive Air (HK)', timeline: '21 days', rate: '11 USD', customs: '1050 NGN', unit: 'per kg', notes: '' }]
  },
  {
    title: 'Passenger Express',
    description: 'Fast passenger-based express route.',
    display_order: 3,
    rate_items: [{ item_name: 'Passenger Express', timeline: '48 hours', rate: '15 USD', customs: '1500 NGN', unit: 'per kg', notes: '' }]
  },
  {
    title: 'Passenger Gadget Express',
    description: 'Gadget-focused passenger express pricing.',
    display_order: 4,
    rate_items: [
      { item_name: 'Brand new phones in a pack', timeline: '', rate: '35000 NGN', customs: '', unit: 'per piece', notes: '' },
      { item_name: 'Used phones not in pack', timeline: '', rate: '23000 NGN', customs: '', unit: 'per piece', notes: '' },
      { item_name: 'iPads / Tablets', timeline: '', rate: '30000 NGN', customs: '', unit: 'per piece', notes: '' },
      { item_name: 'Laptops not in pack', timeline: '', rate: '45000 NGN', customs: '', unit: 'per piece', notes: '' },
      { item_name: 'Laptops in pack', timeline: '', rate: '15 USD', customs: '1500 NGN', unit: 'per kg', notes: '' },
      { item_name: 'New-release iPhone / Samsung models', timeline: '', rate: '+8000 NGN', customs: '', unit: 'per piece', notes: 'Surcharge' }
    ]
  }
];

const normalizeItem = (item: RateItem): RateLine => ({
  item_name: item.item_name || item.route || '',
  timeline: item.timeline || item.delivery_timeline || '',
  rate: String(item.rate || item.amount_per_kg || ''),
  customs: item.customs ? String(item.customs) : '',
  unit: item.unit || '',
  notes: item.notes || ''
});

const AdminRatesPage = () => {
  const [loading, setLoading] = useState(true);
  const [savingDefaults, setSavingDefaults] = useState(false);
  const [rateCards, setRateCards] = useState<RateCard[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState<RateCard | null>(null);
  const [message, setMessage] = useState<Message>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    display_order: 0,
    is_active: true,
    rate_lines: [createEmptyLine()] as RateLine[]
  });

  useEffect(() => {
    loadRateCards();
  }, []);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  const loadRateCards = async () => {
    try {
      setLoading(true);
      const cards = await rateCardAPI.getAllRateCardsAdmin();
      setRateCards(cards);
    } catch (error) {
      console.error(error);
      showMessage('error', 'Failed to load rates');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingCard(null);
    setShowForm(false);
    setFormData({ title: '', description: '', display_order: 0, is_active: true, rate_lines: [createEmptyLine()] });
  };

  const handleEdit = (card: RateCard) => {
    setEditingCard(card);
    setFormData({
      title: card.title,
      description: card.description || '',
      display_order: card.display_order,
      is_active: card.is_active ?? true,
      rate_lines: (card.rate_items || []).map(normalizeItem)
    });
    setShowForm(true);
  };

  const addRateLine = () => setFormData((p) => ({ ...p, rate_lines: [...p.rate_lines, createEmptyLine()] }));
  const updateRateLine = (index: number, field: keyof RateLine, value: string) =>
    setFormData((p) => ({ ...p, rate_lines: p.rate_lines.map((line, i) => (i === index ? { ...line, [field]: value } : line)) }));
  const removeRateLine = (index: number) => setFormData((p) => ({ ...p, rate_lines: p.rate_lines.filter((_, i) => i !== index) }));

  const buildPayload = () => {
    const cleanItems = formData.rate_lines
      .filter((line) => line.item_name.trim())
      .map((line) => ({
        country: 'CHINA',
        amount_per_kg: line.rate,
        mode_of_shipment: formData.title,
        delivery_timeline: line.timeline,
        item_name: line.item_name,
        timeline: line.timeline,
        rate: line.rate,
        customs: line.customs,
        unit: line.unit,
        notes: line.notes
      }));

    return {
      title: formData.title,
      description: formData.description,
      origin_country: 'CHINA',
      destination_country: 'NIGERIA',
      is_two_way: false,
      service_type: 'Shipping',
      mode_of_shipment: formData.title,
      rate_items: cleanItems,
      notes: '',
      is_active: formData.is_active,
      display_order: formData.display_order
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = buildPayload();
      if (!payload.title.trim()) return showMessage('error', 'Title is required');
      if (payload.rate_items.length === 0) return showMessage('error', 'Add at least one pricing line');
      if (editingCard) {
        await rateCardAPI.updateRateCard(editingCard.id, payload);
        showMessage('success', 'Rate updated');
      } else {
        await rateCardAPI.createRateCard(payload as any);
        showMessage('success', 'Rate created');
      }
      resetForm();
      loadRateCards();
    } catch (error: any) {
      console.error(error);
      showMessage('error', error.message || 'Failed to save rate');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this rate card?')) return;
    try {
      await rateCardAPI.deleteRateCard(id);
      showMessage('success', 'Rate deleted');
      loadRateCards();
    } catch {
      showMessage('error', 'Failed to delete rate');
    }
  };

  const seedStandardRates = async () => {
    try {
      setSavingDefaults(true);
      const existingTitles = new Set(rateCards.map((c) => c.title.trim().toLowerCase()));
      for (const card of STANDARD_RATE_CARDS) {
        if (existingTitles.has(card.title.trim().toLowerCase())) continue;
        await rateCardAPI.createRateCard({
          title: card.title,
          description: card.description,
          origin_country: 'CHINA',
          destination_country: 'NIGERIA',
          is_two_way: false,
          service_type: 'Shipping',
          mode_of_shipment: card.title,
          rate_items: card.rate_items.map((line) => ({
            country: 'CHINA',
            amount_per_kg: line.rate,
            mode_of_shipment: card.title,
            delivery_timeline: line.timeline,
            item_name: line.item_name,
            timeline: line.timeline,
            rate: line.rate,
            customs: line.customs,
            unit: line.unit,
            notes: line.notes
          })),
          notes: '',
          is_active: true,
          display_order: card.display_order
        } as any);
      }
      showMessage('success', 'Standard rates added');
      loadRateCards();
    } catch (error: any) {
      console.error(error);
      showMessage('error', error.message || 'Failed to add standard rates');
    } finally {
      setSavingDefaults(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-50 p-8">Loading rates...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Rate Management</h1>
            <p className="text-gray-600">Simple service-based pricing lines.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={seedStandardRates} disabled={savingDefaults} className="px-4 py-2 rounded-lg bg-gray-800 text-white disabled:opacity-60">
              {savingDefaults ? 'Adding...' : 'Add Current Standard Rates'}
            </button>
            <button onClick={() => { resetForm(); setShowForm(true); }} className="px-4 py-2 rounded-lg bg-primary-600 text-white flex items-center gap-1">
              <PlusIcon className="h-5 w-5" /> New Rate
            </button>
          </div>
        </div>

        {message && (
          <div className={`mb-5 rounded-lg p-3 border flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
            {message.type === 'success' ? <CheckIcon className="h-4 w-4" /> : <XMarkIcon className="h-4 w-4" />}
            {message.text}
          </div>
        )}

        {showForm && (
          <div className="mb-6 bg-white border border-gray-200 rounded-xl p-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input value={formData.title} onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))} placeholder="Service name (e.g. Normal Air GZ)" className="border border-gray-300 rounded-lg px-3 py-2" required />
                <input value={formData.description} onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))} placeholder="Short description" className="border border-gray-300 rounded-lg px-3 py-2" />
                <input type="number" value={formData.display_order} onChange={(e) => setFormData((p) => ({ ...p, display_order: parseInt(e.target.value, 10) || 0 }))} placeholder="Display order" className="border border-gray-300 rounded-lg px-3 py-2" />
              </div>

              <div className="space-y-3">
                {formData.rate_lines.map((line, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <input value={line.item_name} onChange={(e) => updateRateLine(index, 'item_name', e.target.value)} placeholder="Item" className="border border-gray-300 rounded px-2 py-2" />
                    <input value={line.timeline} onChange={(e) => updateRateLine(index, 'timeline', e.target.value)} placeholder="Timeline" className="border border-gray-300 rounded px-2 py-2" />
                    <input value={line.rate} onChange={(e) => updateRateLine(index, 'rate', e.target.value)} placeholder="Rate" className="border border-gray-300 rounded px-2 py-2" />
                    <input value={line.customs} onChange={(e) => updateRateLine(index, 'customs', e.target.value)} placeholder="Customs" className="border border-gray-300 rounded px-2 py-2" />
                    <input value={line.unit} onChange={(e) => updateRateLine(index, 'unit', e.target.value)} placeholder="Unit" className="border border-gray-300 rounded px-2 py-2" />
                    <div className="flex gap-1">
                      <input value={line.notes} onChange={(e) => updateRateLine(index, 'notes', e.target.value)} placeholder="Notes" className="border border-gray-300 rounded px-2 py-2 w-full" />
                      <button type="button" onClick={() => removeRateLine(index)} className="text-red-600 px-2"><TrashIcon className="h-5 w-5" /></button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button type="button" onClick={addRateLine} className="px-3 py-2 border border-gray-300 rounded-lg">Add Line</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 text-white">{editingCard ? 'Update Rate' : 'Create Rate'}</button>
                <button type="button" onClick={resetForm} className="px-4 py-2 rounded-lg border border-gray-300">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600">Service</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600">Lines</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600">Order</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rateCards.map((card) => (
                <tr key={card.id} className="border-t border-gray-200">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-gray-900">{card.title}</div>
                    {card.description && <div className="text-sm text-gray-500">{card.description}</div>}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{card.rate_items?.length || 0}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{card.display_order}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(card)} className="text-primary-700"><PencilIcon className="h-5 w-5" /></button>
                      <button onClick={() => handleDelete(card.id)} className="text-red-600"><TrashIcon className="h-5 w-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {rateCards.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500">No rate cards yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminRatesPage;
