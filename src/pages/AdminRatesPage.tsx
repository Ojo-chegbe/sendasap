import React, { useEffect, useState } from 'react';
import { CheckIcon, PencilIcon, PlusIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { RateCard, RateItem, rateCardAPI } from '../lib/api';

type Message = { type: 'success' | 'error'; text: string } | null;
type RateLine = {
  item_name: string;
  rate: string;
  unit: string;
  customs: string;
  timeline: string;
  notes: string;
};

const blankLine = (): RateLine => ({
  item_name: '',
  rate: '',
  unit: 'per kg',
  customs: '',
  timeline: '',
  notes: ''
});

const normalizeItem = (item: RateItem): RateLine => ({
  item_name: item.item_name || item.route || '',
  rate: String(item.rate || item.amount_per_kg || ''),
  unit: item.unit || 'per kg',
  customs: item.customs ? String(item.customs) : '',
  timeline: item.timeline || item.delivery_timeline || '',
  notes: item.notes || ''
});

const AdminRatesPage = () => {
  const [loading, setLoading] = useState(true);
  const [rateCards, setRateCards] = useState<RateCard[]>([]);
  const [editingCard, setEditingCard] = useState<RateCard | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    display_order: 0,
    is_active: true,
    rate_lines: [blankLine()] as RateLine[]
  });

  useEffect(() => {
    loadRateCards();
  }, []);

  const loadRateCards = async () => {
    try {
      setLoading(true);
      const cards = await rateCardAPI.getAllRateCardsAdmin();
      setRateCards(cards.sort((a, b) => a.display_order - b.display_order));
    } catch (error) {
      console.error(error);
      showMessage('error', 'Failed to load rates');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4500);
  };

  const resetForm = () => {
    setEditingCard(null);
    setShowForm(false);
    setFormData({
      title: '',
      description: '',
      display_order: 0,
      is_active: true,
      rate_lines: [blankLine()]
    });
  };

  const handleEdit = (card: RateCard) => {
    setEditingCard(card);
    setShowForm(true);
    setFormData({
      title: card.title,
      description: card.description || '',
      display_order: card.display_order,
      is_active: card.is_active ?? true,
      rate_lines: (card.rate_items || []).map(normalizeItem)
    });
  };

  const addLine = () => {
    setFormData((prev) => ({ ...prev, rate_lines: [...prev.rate_lines, blankLine()] }));
  };

  const removeLine = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      rate_lines: prev.rate_lines.filter((_, i) => i !== index)
    }));
  };

  const updateLine = (index: number, field: keyof RateLine, value: string) => {
    setFormData((prev) => ({
      ...prev,
      rate_lines: prev.rate_lines.map((line, i) => (i === index ? { ...line, [field]: value } : line))
    }));
  };

  const buildPayload = () => {
    const cleanLines = formData.rate_lines.filter((line) => line.item_name.trim() && line.rate.trim());
    return {
      title: formData.title.trim(),
      description: formData.description.trim(),
      origin_country: 'CHINA',
      destination_country: 'NIGERIA',
      is_two_way: false,
      service_type: 'Shipping',
      mode_of_shipment: formData.title.trim(),
      rate_items: cleanLines.map((line) => ({
        country: 'CHINA',
        amount_per_kg: line.rate,
        mode_of_shipment: formData.title.trim(),
        delivery_timeline: line.timeline,
        item_name: line.item_name,
        rate: line.rate,
        unit: line.unit,
        customs: line.customs,
        timeline: line.timeline,
        notes: line.notes
      })),
      notes: '',
      is_active: formData.is_active,
      display_order: formData.display_order
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = buildPayload();
      if (!payload.title) return showMessage('error', 'Service title is required');
      if (!payload.rate_items.length) return showMessage('error', 'Add at least one pricing line with item and rate');

      if (editingCard) {
        await rateCardAPI.updateRateCard(editingCard.id, payload);
        showMessage('success', 'Rate service updated');
      } else {
        await rateCardAPI.createRateCard(payload as any);
        showMessage('success', 'Rate service created');
      }

      resetForm();
      loadRateCards();
    } catch (error: any) {
      console.error(error);
      showMessage('error', error.message || 'Failed to save rate service');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this rate service?')) return;
    try {
      await rateCardAPI.deleteRateCard(id);
      showMessage('success', 'Rate service deleted');
      loadRateCards();
    } catch (error) {
      console.error(error);
      showMessage('error', 'Failed to delete rate service');
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-50 p-8">Loading rates...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rate Upload</h1>
            <p className="text-gray-600">Create services with flexible pricing lines only.</p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="rounded-lg bg-primary-600 px-4 py-2 text-white font-semibold flex items-center gap-1"
          >
            <PlusIcon className="h-5 w-5" /> New Service
          </button>
        </div>

        {message && (
          <div className={`mb-4 rounded-lg border p-3 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
            {message.type === 'success' ? <CheckIcon className="h-4 w-4" /> : <XMarkIcon className="h-4 w-4" />}
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-gray-800">
              Existing Services ({rateCards.length})
            </div>
            {rateCards.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No services yet.</div>
            ) : (
              <div className="divide-y">
                {rateCards.map((card) => (
                  <div key={card.id} className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{card.title}</h3>
                      {card.description && <p className="text-sm text-gray-600 mt-1">{card.description}</p>}
                      <p className="text-xs text-gray-500 mt-2">{card.rate_items?.length || 0} pricing lines</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(card)} className="p-2 text-primary-700 hover:bg-primary-50 rounded-md"><PencilIcon className="h-5 w-5" /></button>
                      <button onClick={() => handleDelete(card.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-md"><TrashIcon className="h-5 w-5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl">
            <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-gray-800">
              {editingCard ? 'Edit Service' : 'Create Service'}
            </div>
            <div className="p-4">
              {!showForm ? (
                <button onClick={() => setShowForm(true)} className="w-full border border-dashed border-gray-300 rounded-lg py-6 text-gray-600 hover:bg-gray-50">
                  Open upload form
                </button>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    value={formData.title}
                    onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Service title (e.g. Passenger Gadget Express)"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Short service description"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    rows={2}
                  />
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData((p) => ({ ...p, display_order: parseInt(e.target.value, 10) || 0 }))}
                    placeholder="Display order"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />

                  <div className="pt-1">
                    <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">Pricing lines</div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {formData.rate_lines.map((line, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-2 bg-gray-50 space-y-2">
                          <input value={line.item_name} onChange={(e) => updateLine(idx, 'item_name', e.target.value)} placeholder="Item (required)" className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs" />
                          <div className="grid grid-cols-2 gap-2">
                            <input value={line.rate} onChange={(e) => updateLine(idx, 'rate', e.target.value)} placeholder="Rate (required)" className="border border-gray-300 rounded px-2 py-1.5 text-xs" />
                            <select value={line.unit} onChange={(e) => updateLine(idx, 'unit', e.target.value)} className="border border-gray-300 rounded px-2 py-1.5 text-xs">
                              <option value="per kg">per kg</option>
                              <option value="per piece">per piece</option>
                              <option value="flat">flat</option>
                              <option value="surcharge">surcharge</option>
                            </select>
                            <input value={line.customs} onChange={(e) => updateLine(idx, 'customs', e.target.value)} placeholder="Customs (optional)" className="border border-gray-300 rounded px-2 py-1.5 text-xs" />
                            <input value={line.timeline} onChange={(e) => updateLine(idx, 'timeline', e.target.value)} placeholder="Timeline (optional)" className="border border-gray-300 rounded px-2 py-1.5 text-xs" />
                          </div>
                          <div className="flex gap-2">
                            <input value={line.notes} onChange={(e) => updateLine(idx, 'notes', e.target.value)} placeholder="Notes (optional)" className="flex-1 border border-gray-300 rounded px-2 py-1.5 text-xs" />
                            <button type="button" onClick={() => removeLine(idx)} className="px-2 text-red-600 border border-red-200 rounded hover:bg-red-50"><TrashIcon className="h-4 w-4" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={addLine} className="mt-2 w-full border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-50">
                      Add pricing line
                    </button>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 bg-primary-600 text-white rounded-lg py-2 text-sm font-semibold">{editingCard ? 'Update service' : 'Create service'}</button>
                    <button type="button" onClick={resetForm} className="px-3 border border-gray-300 rounded-lg text-sm">Cancel</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRatesPage;
