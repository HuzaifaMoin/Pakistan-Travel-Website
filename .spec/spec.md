# Spec Kit Plus - Explore Pakistan

This spec is managed in Spec Kit Plus format for the Explore Pakistan travel website.

# SPEC.md - Explore Pakistan Travel Website

## Project Overview

**Explore Pakistan** is a modern, responsive travel website showcasing Pakistan's tourism destinations. Built with Next.js 15, Supabase, and Tailwind CSS, it features a premium design with earthy teal and warm gold color palette.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Styling with custom design tokens |
| Supabase | PostgreSQL database with RLS |
| AI SDK | AI-powered chat assistant |
| Vercel | Deployment platform |

---

## Database Schema

### Tables

#### `destinations`
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Destination name |
| slug | TEXT | URL-friendly identifier (unique) |
| region | TEXT | Geographic region |
| category | TEXT | Type (Mountains, Heritage, Adventure, Wildlife) |
| description | TEXT | Full description |
| short_description | TEXT | Brief summary |
| image_url | TEXT | Hero image URL |
| gallery | TEXT[] | Additional images |
| best_time_to_visit | TEXT | Recommended season |
| elevation | TEXT | Altitude information |
| weather | TEXT | Climate details |
| travel_tips | TEXT[] | Practical advice |
| highlights | TEXT[] | Key attractions |
| featured | BOOLEAN | Homepage display flag |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last update timestamp |

#### `contact_inquiries`
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Sender's name |
| email | TEXT | Sender's email |
| phone | TEXT | Phone number (optional) |
| subject | TEXT | Inquiry subject |
| message | TEXT | Message content |
| destination_interest | TEXT | Related destination (optional) |
| created_at | TIMESTAMPTZ | Submission timestamp |

#### `chat_messages`
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| session_id | TEXT | Chat session identifier |
| role | TEXT | 'user' or 'assistant' |
| content | TEXT | Message content |
| created_at | TIMESTAMPTZ | Message timestamp |

### Row Level Security (RLS)
- `destinations`: Public read access
- `contact_inquiries`: Anyone can insert
- `chat_messages`: Anyone can insert/read

---

## Project Structure

```
app/
├── page.tsx                    # Homepage
├── layout.tsx                  # Root layout with navbar/footer
├── globals.css                 # Design tokens & global styles
├── destinations/
│   ├── page.tsx               # Destinations listing with filters
│   ├── destinations-filter.tsx # Category/region filter component
│   ├── destinations-grid.tsx   # Grid display component
│   └── [slug]/
│       └── page.tsx           # Individual destination details
├── about/
│   └── page.tsx               # About us page
├── contact/
│   └── page.tsx               # Contact form page
└── api/
    ├── contact/
    │   └── route.ts           # Contact form submission API
    └── chat/
        └── route.ts           # AI chat assistant API

components/
├── navbar.tsx                  # Transparent-to-solid navigation
├── footer.tsx                  # Site footer with links
├── hero.tsx                    # Homepage hero section
├── featured-destinations.tsx   # Featured destinations grid
├── destination-card.tsx        # Destination preview card
├── why-pakistan.tsx           # Value proposition section
├── cta-section.tsx            # Call-to-action section
├── chat-widget.tsx            # Floating AI chat widget
└── ui/                        # shadcn/ui components

lib/
├── supabase/
│   ├── client.ts              # Browser Supabase client
│   └── server.ts              # Server Supabase client
├── types.ts                   # TypeScript interfaces
└── utils.ts                   # Utility functions
```

---

## Design System

### Color Palette (OKLCH)
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| Primary | Earthy Teal (oklch 0.45 0.12 180) | Brighter Teal | Buttons, links, accents |
| Accent | Warm Gold (oklch 0.65 0.15 65) | Warmer Gold | Highlights, badges |
| Background | Cream (oklch 0.98 0.005 90) | Deep Blue | Page backgrounds |
| Foreground | Dark Brown (oklch 0.15 0.02 30) | Off-white | Text content |

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Monospace**: Geist Mono

### Component Patterns
- Rounded corners (0.75rem radius)
- Glassmorphism for overlays
- Smooth hover transitions (300-500ms)
- Card-based content display

---

## Features

### 1. Homepage
- Full-screen hero with parallax effect
- Featured destinations grid (5 items)
- "Why Pakistan" value propositions
- Call-to-action section

### 2. Destinations
- Filterable grid by category/region
- Dynamic routing with slug
- Detailed destination pages with:
  - Hero image
  - Description
  - Highlights list
  - Travel tips
  - Quick facts sidebar

### 3. About Page
- Company story
- Statistics
- Team members
- Core values

### 4. Contact Page
- Contact information
- Form with validation
- Success state
- Pre-filled from destination pages

### 5. AI Chat Widget
- Floating chat button
- Pakistan travel knowledge base
- Conversation history
- Graceful error handling

---

## API Endpoints

### POST `/api/contact`
Submits a contact inquiry.

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string (optional)",
  "subject": "string",
  "message": "string",
  "destination_interest": "string (optional)"
}
```

**Response:** `{ "success": true }`

### POST `/api/chat`
Sends a message to the AI assistant.

**Request Body:**
```json
{
  "message": "string"
}
```

**Response:** `{ "reply": "string" }`

---

## Seeded Destinations

1. **Hunza Valley** - Mountains, Gilgit-Baltistan (Featured)
2. **Skardu** - Mountains, Gilgit-Baltistan (Featured)
3. **Swat Valley** - Mountains, Khyber Pakhtunkhwa (Featured)
4. **Fairy Meadows** - Adventure, Gilgit-Baltistan (Featured)
5. **Lahore** - Heritage, Punjab (Featured)
6. **Mohenjo-daro** - Heritage, Sindh
7. **Deosai National Park** - Wildlife, Gilgit-Baltistan
8. **Naltar Valley** - Mountains, Gilgit-Baltistan

---

## Environment Variables

Required in Vercel project settings:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |

---

## Deployment

The project is configured for Vercel deployment with:
- Automatic revalidation (1 hour for static pages)
- Edge-optimized API routes
- Image optimization via Next.js Image component

---

## Future Enhancements

- [ ] User authentication for saved trips
- [ ] Trip booking/itinerary builder
- [ ] Reviews and ratings system
- [ ] Multi-language support (Urdu, Arabic)
- [ ] Interactive map integration
- [ ] Blog/travel stories section
- [ ] Newsletter subscription
- [ ] Dark mode toggle

---

## Author
Built with Explore Pakistan - Showcasing the beauty of Pakistan to the world.
