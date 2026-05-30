export interface Destination {
  id: string
  name: string
  slug: string
  region: string
  category: string
  description: string
  short_description: string
  image_url: string
  gallery: string[]
  best_time_to_visit: string | null
  elevation: string | null
  weather: string | null
  travel_tips: string[] | null
  highlights: string[] | null
  featured: boolean
  created_at: string
  updated_at: string
}

export interface ContactInquiry {
  id?: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  destination_interest?: string
  created_at?: string
}

export interface ChatMessage {
  id?: string
  session_id: string
  role: 'user' | 'assistant'
  content: string
  created_at?: string
}
