# GreenCare AI - Deployment Guide

This guide provides instructions for deploying the GreenCare AI application to various platforms.

## Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Git
- Vercel/Netlify/AWS account (for deployment)

## Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your API keys:
   ```
   VITE_GNEWS_API_KEY=your_gnews_api_key_here
   VITE_DATA_GOV_API_KEY=your_data_gov_api_key_here
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

2. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## Building for Production

1. Build the application:
   ```bash
   npm run build
   # or
   yarn build
   ```

2. The built files will be in the `dist` directory.

## Deployment

### Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod
   ```

### AWS Amplify

1. Connect your repository to AWS Amplify Console
2. Set build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths: []
   ```
3. Add environment variables in the AWS Amplify Console

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| VITE_GNEWS_API_KEY | Yes | API key for GNews API |
| VITE_DATA_GOV_API_KEY | No | API key for data.gov.in (fallback provided) |
| VITE_SUPABASE_URL | No | Supabase project URL |
| VITE_SUPABASE_ANON_KEY | No | Supabase anonymous key |

## Troubleshooting

- If you encounter CORS issues, consider setting up a backend proxy
- For API rate limiting, implement caching or use a backend service
- Check browser console for any error messages

## License

This project is licensed under the MIT License.
