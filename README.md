# Explore Pakistan

## Project Overview

Explore Pakistan is a modern, visually rich travel website built with Next.js and Supabase. It highlights Pakistan's top tourism destinations, offers dynamic destination pages, supports visitor inquiries, and includes an AI-powered travel assistant chat widget.

## Features

- Responsive landing page with hero section and featured destinations
- Destination listing page with region and category filters
- Dynamic destination detail pages using slugs
- Contact form with Supabase-backed inquiry storage
- Floating AI chat widget powered by Google Gemini (Generative AI)
- Dark/light theme support and premium design system
- Supabase integration for destinations, contact inquiries, and chat history

## Technology Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL + RLS)
- Google Gemini via `@ai-sdk/google` and `ai`
- Radix UI and shadcn/ui components
- React 19
- Vercel-ready deployment

## Installation

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd explore-pakistan-website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root.
4. Add the required environment variables (see below).

5. Run the development server:

   ```bash
   npm run dev
   ```

6. Open the app in your browser at `http://localhost:3000`

## API Setup

This project provides two main API routes:

- `POST /api/contact` — accepts contact inquiries and saves them to the `contact_inquiries` Supabase table.
- `POST /api/chat` — forwards user prompts to Google Gemini and stores chat messages in the `chat_messages` Supabase table.

### Contact API

The contact endpoint expects a JSON payload with:

- `name` (string)
- `email` (string)
- `subject` (string)
- `message` (string)
- `phone` (string, optional)
- `destination_interest` (string, optional)

### Chat API

The chat endpoint expects a JSON payload with:

- `message` (string)

It uses the `google('gemini-flash-latest')` model and the built-in AI SDK to generate travel assistant responses.

## Environment Variables

Create a `.env` file with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-supabase-publishable-key>
GOOGLE_GENERATIVE_AI_API_KEY=<your-google-generative-ai-api-key>
```

### Notes

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are required by the Supabase client.
- `GOOGLE_GENERATIVE_AI_API_KEY` is required for the AI chat assistant when using Google Gemini.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is included for compatibility with any client-side Supabase publishable token workflows.

## Deployment

The app is ready for deployment on platforms that support Next.js, such as Vercel.

1. Push the project to your Git provider.
2. Connect the repository to your deployment platform.
3. Add the same environment variables to the deployment settings.
4. Use the build command:

   ```bash
   npm run build
   ```

5. Start the production server:

   ```bash
   npm start
   ```

### Vercel

- Set up a new Vercel project and point it at this repository.
- Configure environment variables in the Vercel dashboard.
- Vercel will automatically detect the Next.js app and deploy it.

## Notes

- The Supabase tables expected by the app are `destinations`, `contact_inquiries`, and `chat_messages`.
- The app uses server-side Supabase clients in `lib/supabase/server.ts` and browser clients in `lib/supabase/client.ts`.
- Analytics are enabled in production only via `@vercel/analytics`.


## ScreenShots

Go to Screenshots folder
