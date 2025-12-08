# 🚀 Quick Setup Guide

## Step 1: Get Your Neon Database URL

1. Go to [neon.tech](https://neon.tech) and sign up/login
2. Create a new project
3. Copy your database connection string
4. It should look like: `postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require`

## Step 2: Create Environment File

Create a `.env` file in your project root with:

```env
DATABASE_URL=postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
API_BASE_URL=http://localhost:3000/api
```

## Step 3: Setup Database Tables

Run this command to automatically create all tables:

```bash
npm run db:setup
```

This will:
- ✅ Connect to your Neon database
- ✅ Create the exchange_rates table
- ✅ Create the tracking_records table
- ✅ Insert a default exchange rate (120.50)
- ✅ Create performance indexes
- ✅ Verify everything is working

## Step 4: Start the Application

```bash
npm run dev:full
```

This runs both the backend API server and frontend development server.

## Step 5: Access Your Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api

## Troubleshooting

If you get connection errors:

1. **Check your .env file** - Make sure DATABASE_URL is correct
2. **Verify Neon database** - Make sure it's running in your dashboard
3. **Test connection**: `npm run db:verify`

## What Gets Created

### Exchange Rates Table
- Stores RMB to NGN exchange rates
- Admin can update rates
- Users see current rates

### Tracking Records Table
- Stores shipment tracking information
- Admin can add/edit/delete records
- Users can search by tracking number

## Next Steps

1. Go to the admin pages to start adding data
2. Test the user pages to see the data
3. Everything is now connected to your Neon database!
