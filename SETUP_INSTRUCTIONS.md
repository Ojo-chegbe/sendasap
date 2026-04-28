# 🚀 Complete Setup Instructions

## Quick Setup (5 minutes)

### Step 1: Get Your Neon Database (FREE)

1. **Go to [neon.tech](https://neon.tech)** and sign up (it's free!)
2. **Create a new project**:
   - Click "Create Project"
   - Choose a name (e.g., "sendasap")
   - Select a region close to you
   - Click "Create Project"
3. **Copy your database connection string**:
   - In your Neon dashboard, go to your project
   - Click on "Connection Details" or "Connection String"
   - Copy the connection string (it looks like: `postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require`)

### Step 2: Configure Environment

1. **Open the `.env` file** in your project root
2. **Replace `your_neon_database_url_here`** with your actual Neon database URL
3. **Save the file**

### Step 3: Setup Database

Run this command to create all database tables and seed initial data:

```bash
npm run db:setup
```

This will:
- ✅ Generate Prisma client
- ✅ Create database tables (exchange_rates, tracking_records)
- ✅ Insert default exchange rate (120.50)
- ✅ Create sample tracking record

### Step 4: Start the Application

Run both frontend and backend together:

```bash
npm run dev:full
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Step 5: Access Your Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

## Verification

To verify everything is working:

```bash
npm run db:verify
```

This will check:
- Database connection
- Table existence
- Sample data

## Troubleshooting

### "Can't reach database server"
- Make sure your DATABASE_URL in `.env` is correct
- Check that your Neon database is active in the dashboard
- Verify the connection string includes `?sslmode=require`

### "Environment variable not found"
- Make sure `.env` file exists in the project root
- Check that DATABASE_URL is set correctly
- Restart your terminal/IDE after creating `.env`

### "Tables don't exist"
- Run `npm run db:setup` again
- Check database connection with `npm run db:verify`

## What's Included

After setup, you'll have:
- ✅ Database with exchange rates and tracking records
- ✅ Default exchange rate: 120.50
- ✅ Sample tracking record: SAS001234
- ✅ Full admin interface for managing data
- ✅ User interface for conversions and tracking

## Next Steps

1. Visit http://localhost:5173
2. Navigate to Admin pages to manage exchange rates and tracking
3. Test the user pages for currency conversion and shipment tracking

Enjoy your SendAsap logistics management system! 🎉


