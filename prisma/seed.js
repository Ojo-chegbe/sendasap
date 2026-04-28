// Prisma seed file
// This will populate your database with initial data

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  try {
    // Check if we already have data
    const existingRate = await prisma.exchangeRate.findFirst();
    
    if (!existingRate) {
      // Create default exchange rate
      await prisma.exchangeRate.create({
        data: {
          rate: 120.50
        }
      });
      console.log('✅ Default exchange rate created');
    } else {
      console.log('✅ Exchange rate already exists');
    }

    // Check if we have any tracking records
    const existingRecords = await prisma.trackingRecord.count();
    
    if (existingRecords === 0) {
      // Create sample tracking record
      await prisma.trackingRecord.create({
        data: {
          trackingId: 'SAS001234',
          customerName: 'Adebayo Johnson',
          shipmentType: 'Electronics',
          origin: 'Guangzhou, China',
          destination: 'Lagos, Nigeria',
          estimatedDelivery: new Date('2025-01-15'),
          currentStatus: 'In Transit',
          statusHistory: [
            { status: 'Order Received', completed: true, date: '2025-01-05', time: '10:30 AM' },
            { status: 'Processing at Warehouse', completed: true, date: '2025-01-06', time: '02:15 PM' },
            { status: 'Shipped from Origin Country', completed: true, date: '2025-01-07', time: '08:45 AM' },
            { status: 'In Transit', completed: true, date: '2025-01-08', time: '06:20 PM' },
            { status: 'Arrived in Nigeria', completed: false, date: '', time: '' },
            { status: 'Ready for Pickup / Out for Delivery', completed: false, date: '', time: '' },
            { status: 'Delivered', completed: false, date: '', time: '' }
          ]
        }
      });
      console.log('✅ Sample tracking record created');
    } else {
      console.log('✅ Tracking records already exist');
    }

    console.log('🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
