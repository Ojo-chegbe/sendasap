import { neon } from '@neondatabase/serverless';

// Database connection
const sql = neon(process.env.DATABASE_URL || '');

// Database schema initialization
export const initializeDatabase = async () => {
  try {
    // Create exchange_rates table
    await sql`
      CREATE TABLE IF NOT EXISTS exchange_rates (
        id SERIAL PRIMARY KEY,
        rate DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Create tracking_records table
    await sql`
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
      )
    `;

    // Insert default exchange rate if none exists
    const existingRate = await sql`SELECT id FROM exchange_rates LIMIT 1`;
    if (existingRate.length === 0) {
      await sql`INSERT INTO exchange_rates (rate) VALUES (120.50)`;
    }

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

export { sql };
