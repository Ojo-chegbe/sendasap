// Database verification script
// Run this to check if your database connection and tables are working

import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const prisma = new PrismaClient();

async function verifyDatabase() {
  try {
    console.log('🔍 Verifying database connection...');
    
    // Test connection
    await prisma.$connect();
    console.log('✅ Database connection successful!');
    
    // Check if tables exist by querying them
    console.log('\n🔍 Checking tables...');
    
    // Check exchange rates
    const rateCount = await prisma.exchangeRate.count();
    console.log(`💱 Exchange rates in database: ${rateCount}`);
    
    // Check tracking records
    const recordCount = await prisma.trackingRecord.count();
    console.log(`📦 Tracking records in database: ${recordCount}`);
    
    if (rateCount >= 0 && recordCount >= 0) {
      console.log('✅ All required tables exist and are accessible!');
      
      // Get latest exchange rate
      const latestRate = await prisma.exchangeRate.findFirst({
        orderBy: { updatedAt: 'desc' }
      });
      
      if (latestRate) {
        console.log(`💱 Latest exchange rate: ₦${latestRate.rate}`);
      }
      
      // Get sample tracking record
      const sampleRecord = await prisma.trackingRecord.findFirst();
      if (sampleRecord) {
        console.log(`📦 Sample tracking record: ${sampleRecord.trackingId} - ${sampleRecord.customerName}`);
      }
      
    } else {
      console.log('❌ Tables not accessible. Please run: npm run db:setup');
    }
    
  } catch (error) {
    console.error('❌ Database verification failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure your .env file has the correct DATABASE_URL');
    console.log('2. Check that your Neon database is running');
    console.log('3. Verify your database credentials are correct');
    console.log('4. Run: npm run db:setup');
  } finally {
    await prisma.$disconnect();
  }
}

verifyDatabase();
