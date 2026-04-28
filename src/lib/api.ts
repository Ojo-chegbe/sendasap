// API utility functions for database operations

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// Exchange Rate API functions
export const exchangeRateAPI = {
  // Get current exchange rate
  getCurrentRate: async (): Promise<{ rate: number; lastUpdated: string }> => {
    const response = await fetch(`${API_BASE_URL}/exchange-rate`);
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rate');
    }
    return response.json();
  },

  // Update exchange rate (admin only)
  updateRate: async (newRate: number): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/exchange-rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ rate: newRate }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update exchange rate');
    }
    return response.json();
  },

  // Get rate history (admin only)
  getRateHistory: async (): Promise<Array<{
    id: number;
    rate: number;
    created_at: string;
  }>> => {
    const response = await fetch(`${API_BASE_URL}/exchange-rate/history`);
    if (!response.ok) {
      throw new Error('Failed to fetch rate history');
    }
    return response.json();
  }
};

// Tracking API functions
export const trackingAPI = {
  // Generate unique tracking ID
  generateTrackingId: async (): Promise<{ success: boolean; tracking_id?: string; message?: string }> => {
    const response = await fetch(`${API_BASE_URL}/tracking/generate-id`);
    if (!response.ok) {
      throw new Error('Failed to generate tracking ID');
    }
    return response.json();
  },

  // Search tracking record by ID
  searchTracking: async (trackingId: string): Promise<{
    tracking_id: string;
    customer_name: string;
    shipment_type: string;
    origin: string;
    destination: string;
    estimated_delivery: string;
    current_status: string;
    status_history: Array<{
      status: string;
      completed: boolean;
      date: string;
      time: string;
    }>;
  } | null> => {
    const response = await fetch(`${API_BASE_URL}/tracking/${trackingId}`);
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Failed to search tracking record');
    }
    return response.json();
  },

  // Get all tracking records (admin only)
  getAllRecords: async (): Promise<Array<{
    id: number;
    tracking_id: string;
    customer_name: string;
    shipment_type: string;
    origin: string;
    destination: string;
    estimated_delivery: string;
    current_status: string;
    created_at: string;
  }>> => {
    const response = await fetch(`${API_BASE_URL}/tracking`);
    if (!response.ok) {
      throw new Error('Failed to fetch tracking records');
    }
    return response.json();
  },

  // Create tracking record (admin only)
  createRecord: async (record: {
    tracking_id: string;
    customer_name: string;
    shipment_type: string;
    origin: string;
    destination: string;
    estimated_delivery: string;
    current_status: string;
  }): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/tracking`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create tracking record');
    }
    return response.json();
  },

  // Update tracking record (admin only)
  updateRecord: async (id: number, record: {
    tracking_id: string;
    customer_name: string;
    shipment_type: string;
    origin: string;
    destination: string;
    estimated_delivery: string;
    current_status: string;
  }): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update tracking record');
    }
    return response.json();
  },

  // Delete tracking record (admin only)
  deleteRecord: async (id: number): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete tracking record');
    }
    return response.json();
  }
};

// Rate Card API functions
export interface RateItem {
  item_name?: string;
  rate?: string | number;
  customs?: string | number;
  unit?: string;
  timeline?: string;
  notes?: string;
  route?: string;
  weight?: string;
  country: string;
  amount_per_kg: string | number;
  mode_of_shipment: string;
  delivery_timeline: string;
}

export interface RateCard {
  id: number;
  title: string;
  description?: string;
  origin_country: string;
  destination_country: string;
  is_two_way: boolean;
  service_type: string;
  mode_of_shipment: string;
  rate_items: RateItem[];
  exchange_rate?: number;
  validity_period?: string;
  notes?: string;
  is_active?: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export const rateCardAPI = {
  // Get all active rate cards (public)
  getAllRateCards: async (): Promise<RateCard[]> => {
    const response = await fetch(`${API_BASE_URL}/rate-cards`);
    if (!response.ok) {
      throw new Error('Failed to fetch rate cards');
    }
    return response.json();
  },

  // Get single rate card by ID (public)
  getRateCard: async (id: number): Promise<RateCard> => {
    const response = await fetch(`${API_BASE_URL}/rate-cards/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch rate card');
    }
    return response.json();
  },

  // Get all rate cards including inactive (admin only)
  getAllRateCardsAdmin: async (): Promise<RateCard[]> => {
    const response = await fetch(`${API_BASE_URL}/admin/rate-cards`);
    if (!response.ok) {
      throw new Error('Failed to fetch rate cards');
    }
    return response.json();
  },

  // Create rate card (admin only)
  createRateCard: async (rateCard: Omit<RateCard, 'id' | 'created_at' | 'updated_at'>): Promise<{ success: boolean; message: string; rate_card: RateCard }> => {
    const response = await fetch(`${API_BASE_URL}/admin/rate-cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rateCard),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create rate card');
    }
    return response.json();
  },

  // Update rate card (admin only)
  updateRateCard: async (id: number, rateCard: Partial<Omit<RateCard, 'id' | 'created_at' | 'updated_at'>>): Promise<{ success: boolean; message: string; rate_card: RateCard }> => {
    const response = await fetch(`${API_BASE_URL}/admin/rate-cards/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rateCard),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update rate card');
    }
    return response.json();
  },

  // Delete rate card (admin only)
  deleteRateCard: async (id: number): Promise<{ success: boolean; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/admin/rate-cards/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete rate card');
    }
    return response.json();
  }
};
