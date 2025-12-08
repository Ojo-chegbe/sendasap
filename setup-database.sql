-- Database setup script for SendAsap Logistics Management System
-- Run this in your Neon database SQL editor or psql client

-- Create exchange_rates table
CREATE TABLE IF NOT EXISTS exchange_rates (
  id SERIAL PRIMARY KEY,
  rate DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create tracking_records table
CREATE TABLE IF NOT EXISTS tracking_records (
  id SERIAL PRIMARY KEY,
  tracking_id VARCHAR(50) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  shipment_type VARCHAR(100) NOT NULL,
  origin VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  estimated_delivery DATE NOT NULL,
  current_status VARCHAR(100) NOT NULL,
  status_history JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default exchange rate if none exists
INSERT INTO exchange_rates (rate) 
SELECT 120.50 
WHERE NOT EXISTS (SELECT 1 FROM exchange_rates);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tracking_records_tracking_id ON tracking_records(tracking_id);
CREATE INDEX IF NOT EXISTS idx_exchange_rates_created_at ON exchange_rates(created_at);

-- Verify tables were created
SELECT 'Tables created successfully!' as status;
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
