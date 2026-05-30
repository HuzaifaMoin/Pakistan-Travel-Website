import { createClient } from '@/lib/supabase/server'
import { Hero } from '@/components/hero'
import { FeaturedDestinations } from '@/components/featured-destinations'
import { WhyPakistan } from '@/components/why-pakistan'
import { CTASection } from '@/components/cta-section'
import type { Destination } from '@/lib/types'

export const revalidate = 3600 // Revalidate every hour

async function getFeaturedDestinations(): Promise<Destination[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: false })
    .limit(5)

  if (error) {
    console.error('Error fetching destinations:', error)
    return []
  }

  return data || []
}

export default async function HomePage() {
  const destinations = await getFeaturedDestinations()

  return (
    <>
      <Hero />
      <FeaturedDestinations destinations={destinations} />
      <WhyPakistan />
      <CTASection />
    </>
  )
}
