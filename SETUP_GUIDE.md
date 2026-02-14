# GreenCare AI - Setup Guide

## Quick Start (Testing with Mock Data)

The Agnews page is currently set up to show **mock data** when API keys are not configured. This allows you to test the UI immediately.

## Production Setup

To enable real-time weather and news updates, follow these steps:

### 1. Get API Keys

#### OpenWeatherMap (Weather)
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to "API keys" section
4. Copy your API key

#### GNews (News)
1. Visit [GNews](https://gnews.io/)
2. Sign up for a free account
3. Copy your API key from the dashboard

#### Google Gemini (AI Processing)
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key

### 2. Update .env File

Open `e:\PROJECT\GreenCare-AI\.env` and replace the placeholders:

```env
VITE_GNEWS_API_KEY=your_actual_gnews_key_here
VITE_OPENWEATHER_API_KEY=your_actual_openweather_key_here
VITE_SUPABASE_URL=https://pwycoayepygxnygufqkh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB3eWNvYXllcHlneG55Z3VmcWtoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3MjU4MDcsImV4cCI6MjA3MDMwMTgwN30.Nr8lNuDc755NLXibjzXifCuUgfomZ6f-XQ4Rm604vCA
```

### 3. Deploy Supabase Edge Function

```powershell
# Install Supabase CLI if you haven't already
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref pwycoayepygxnygufqkh

# Set secrets for the edge function
supabase secrets set GEMINI_API_KEY=your_gemini_key_here
supabase secrets set GNEWS_API_KEY=your_gnews_key_here

# Deploy the function
supabase functions deploy fetch-ag-news
```

### 4. Restart Development Server

After updating the `.env` file:

```powershell
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
```

## Testing

1. Click "User Login" in the navigation bar
2. Enter your location (e.g., "Mumbai")
3. Click "Login / Register"
4. Navigate to "Agnews" to see personalized weather and news

## Troubleshooting

- **Weather not loading**: Check that `VITE_OPENWEATHER_API_KEY` is set correctly
- **News not loading**: Ensure the Supabase Edge Function is deployed
- **"Failed to fetch"**: Check browser console (F12) for detailed error messages
