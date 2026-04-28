// Database setup script
// This will create all necessary tables in your Neon database

import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';
import readline from 'readline';

// Load environment variables
dotenv.config();

const sql = neon(process.env.DATABASE_URL);

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function setupDatabase() {
  try {
    console.log('🚀 Starting database setup...\n');
    
    // Test connection first
    console.log('🔍 Testing database connection...');
    const connectionTest = await sql`SELECT NOW() as current_time`;
    console.log('✅ Database connection successful!');
    console.log(`📅 Connected at: ${connectionTest[0].current_time}\n`);
    
    // Create exchange_rates table
    console.log('📊 Creating exchange_rates table...');
    await sql`
      CREATE TABLE IF NOT EXISTS exchange_rates (
        id SERIAL PRIMARY KEY,
        rate DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log('✅ exchange_rates table created/verified');
    
    // Create tracking_records table
    console.log('📦 Creating tracking_records table...');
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
    console.log('✅ tracking_records table created/verified');
    
    // Create indexes for better performance
    console.log('🔍 Creating indexes...');
    await sql`CREATE INDEX IF NOT EXISTS idx_tracking_records_tracking_id ON tracking_records(tracking_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_exchange_rates_created_at ON exchange_rates(created_at)`;
    console.log('✅ Indexes created/verified');
    
    // Insert default exchange rate if none exists
    console.log('💱 Setting up default exchange rate...');
    const existingRate = await sql`SELECT id FROM exchange_rates LIMIT 1`;
    if (existingRate.length === 0) {
      await sql`INSERT INTO exchange_rates (rate) VALUES (120.50)`;
      console.log('✅ Default exchange rate (120.50) inserted');
    } else {
      console.log('✅ Exchange rate already exists');
    }
    
    // Verify tables
    console.log('\n🔍 Verifying setup...');
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('exchange_rates', 'tracking_records')
    `;
    
    console.log(`📊 Found ${tables.length} tables:`, tables.map(t => t.table_name));
    
    // Count records
    const rateCount = await sql`SELECT COUNT(*) as count FROM exchange_rates`;
    const recordCount = await sql`SELECT COUNT(*) as count FROM tracking_records`;
    
    console.log(`💱 Exchange rates: ${rateCount[0].count}`);
    console.log(`📦 Tracking records: ${recordCount[0].count}`);
    
    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Run: npm run dev:full');
    console.log('2. Visit: http://localhost:5173');
    console.log('3. Go to admin pages to start adding data');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure your .env file exists and has DATABASE_URL');
    console.log('2. Check that your Neon database is running');
    console.log('3. Verify your database credentials are correct');
    console.log('4. Make sure you have the right permissions on your database');
  } finally {
    rl.close();
  }
}

// Check if DATABASE_URL is set
if (!process.env.DATABASE_URL) {
  console.log('❌ DATABASE_URL not found in environment variables');
  console.log('📝 Please create a .env file with your Neon database URL:');
  console.log('DATABASE_URL=postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require');
  process.exit(1);
}

setupDatabase();
