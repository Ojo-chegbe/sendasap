# SendAsap - Logistics Management System

A comprehensive logistics management system with admin controls for exchange rate management and shipment tracking, built with React, TypeScript, and Neon PostgreSQL database.

## Features

### Admin Features
- **Exchange Rate Management**: Admin can update RMB to NGN exchange rates
- **Tracking Management**: Admin can add, edit, and delete shipment tracking records
- **Rate History**: View historical exchange rate changes
- **Real-time Updates**: Changes are immediately reflected in user-facing pages

### User Features
- **Currency Converter**: Convert RMB to NGN using admin-set exchange rates
- **Shipment Tracking**: Search for shipments using tracking numbers
- **Real-time Status**: View current shipment status and timeline

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: Neon PostgreSQL with Prisma ORM
- **Icons**: Heroicons
- **Styling**: Tailwind CSS with custom gradients

## Setup Instructions

### 1. Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Neon database account (free tier available)

### 2. Database Setup

1. Create a Neon database account at [neon.tech](https://neon.tech)
2. Create a new project and database
3. Copy your database connection string

### 3. Environment Configuration

1. Create a `.env` file in your project root:
   ```env
   DATABASE_URL=postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   API_BASE_URL=http://localhost:3000/api
   ```

### 4. Installation

Install dependencies:
```bash
npm install
```

### 5. Database Setup

Set up your database with Prisma:
```bash
npm run db:setup
```

This will:
- Generate Prisma client
- Push schema to your database
- Seed with initial data

### 6. Running the Application

#### Option 1: Run both frontend and backend together
```bash
npm run dev:full
```

#### Option 2: Run separately

Terminal 1 - Backend API server:
```bash
npm run server
```

Terminal 2 - Frontend development server:
```bash
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

## Database Schema

### Exchange Rates Table
```sql
CREATE TABLE exchange_rates (
  id SERIAL PRIMARY KEY,
  rate DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tracking Records Table
```sql
CREATE TABLE tracking_records (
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
```

## API Endpoints

### Exchange Rate Endpoints
- `GET /api/exchange-rate` - Get current exchange rate
- `POST /api/exchange-rate` - Update exchange rate (admin)
- `GET /api/exchange-rate/history` - Get rate history (admin)

### Tracking Endpoints
- `GET /api/tracking/:trackingId` - Search tracking record
- `GET /api/tracking` - Get all tracking records (admin)
- `POST /api/tracking` - Create tracking record (admin)
- `PUT /api/tracking/:id` - Update tracking record (admin)
- `DELETE /api/tracking/:id` - Delete tracking record (admin)

## Usage

### Admin Workflow

1. **Set Exchange Rate**:
   - Navigate to Admin RMB page
   - Enter new exchange rate
   - Rate is immediately available to users

2. **Manage Tracking Records**:
   - Navigate to Admin Tracking page
   - Add new tracking records with customer details
   - Edit existing records as needed
   - Delete outdated records

### User Workflow

1. **Currency Conversion**:
   - Navigate to RMB Conversion page
   - Enter amount in RMB or NGN
   - See real-time conversion using admin-set rates

2. **Track Shipment**:
   - Navigate to Tracking page
   - Enter tracking number
   - View shipment status and timeline

## Development

### Project Structure
```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
│   ├── AdminRmbPage.tsx
│   ├── AdminTrackingPage.tsx
│   ├── RmbConversionPage.tsx
│   └── TrackingPage.tsx
├── lib/                # Utility functions
│   ├── api.ts          # API client functions
│   └── prisma.ts       # Prisma client configuration
├── main.tsx           # App entry point
prisma/
├── schema.prisma      # Database schema
└── seed.js           # Database seeding script
```

### Prisma Commands

- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and run migrations
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:seed` - Seed database with initial data
- `npm run db:verify` - Verify database connection and data

### Key Features

- **Real-time Updates**: Changes in admin pages immediately reflect in user pages
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Database Integration**: PostgreSQL with Neon for reliable data storage

## Deployment

### Frontend Deployment
The frontend can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages

### Backend Deployment
The backend can be deployed to:
- Railway
- Render
- Heroku
- DigitalOcean

### Database
Neon provides managed PostgreSQL with:
- Automatic backups
- Scaling capabilities
- Global distribution
- Free tier available

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
