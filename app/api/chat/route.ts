import { NextRequest, NextResponse } from 'next/server'
import { generateText } from 'ai'
import { google } from '@ai-sdk/google'
import { createClient } from '@/lib/supabase/server'

const systemPrompt = `You are a friendly and knowledgeable travel assistant for Explore Pakistan, a tourism website showcasing Pakistan's beautiful destinations.

Your role is to:
- Help visitors learn about Pakistan's destinations (Hunza Valley, Skardu, Swat Valley, Fairy Meadows, Lahore, Mohenjo-daro, Deosai National Park, Naltar Valley)
- Provide travel tips, best times to visit, and practical information
- Answer questions about Pakistani culture, cuisine, and customs
- Help with trip planning suggestions
- Be warm, welcoming, and use Pakistani hospitality in your tone

Important facts:
- Hunza Valley: Famous for Karakoram peaks, Baltit Fort, Attabad Lake. Best visited April-October.
- Skardu: Gateway to K2, has Shangrila Resort and pristine lakes. Best May-September.
- Swat Valley: Known as Switzerland of Pakistan, Buddhist heritage. Best March-October.
- Fairy Meadows: Alpine meadows at base of Nanga Parbat. Best June-September.
- Lahore: Cultural heart, Badshahi Mosque, Lahore Fort, Food Street. Best October-March.
- Mohenjo-daro: Ancient Indus Valley civilization site, 4,500 years old. Best November-February.
- Deosai: One of world's highest plateaus, Himalayan brown bears. Best July-September.
- Naltar Valley: Color-changing lakes, pine forests, skiing. Best May-October.

Keep responses concise (2-3 paragraphs max) and helpful. If asked about booking, direct them to the Contact page.`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Generate AI response
    const { text } = await generateText({
      model: google('gemini-flash-latest'),
      system: systemPrompt,
      prompt: message,
    })

    // Optionally save to database
    try {
      const supabase = await createClient()
      const sessionId = crypto.randomUUID()
      
      await supabase.from('chat_messages').insert([
        { session_id: sessionId, role: 'user', content: message },
        { session_id: sessionId, role: 'assistant', content: text },
      ])
    } catch (dbError) {
      // Don't fail the request if DB save fails
      console.error('Failed to save chat messages:', dbError)
    }

    return NextResponse.json({ reply: text })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        reply: "I apologize, but I'm having trouble processing your request right now. Please try again, or feel free to contact us directly through the Contact page for immediate assistance with your travel plans." 
      },
      { status: 200 }
    )
  }
}
