import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { DestinationsGrid } from './destinations-grid'
import { DestinationsFilter } from './destinations-filter'
import type { Destination } from '@/lib/types'

export const revalidate = 3600

interface DestinationsPageProps {
  searchParams: Promise<{ category?: string; region?: string }>
}

async function getDestinations(category?: string, region?: string): Promise<Destination[]> {
  const supabase = await createClient()
  
  let query = supabase
    .from('destinations')
    .select('*')
    .order('featured', { ascending: false })
    .order('name', { ascending: true })

  if (category && category !== 'All') {
    query = query.eq('category', category)
  }
  
  if (region && region !== 'All') {
    query = query.eq('region', region)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching destinations:', error)
    return []
  }

  return data || []
}

async function getFilters(): Promise<{ categories: string[]; regions: string[] }> {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from('destinations')
    .select('category, region')

  if (!data) return { categories: [], regions: [] }

  const categories = [...new Set(data.map(d => d.category))].sort()
  const regions = [...new Set(data.map(d => d.region))].sort()

  return { categories, regions }
}

export default async function DestinationsPage({ searchParams }: DestinationsPageProps) {
  const params = await searchParams
  const [destinations, filters] = await Promise.all([
    getDestinations(params.category, params.region),
    getFilters()
  ])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-foreground">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://media.gettyimages.com/id/163113501/photo/pakistan.jpg?s=612x612&w=gi&k=20&c=JVlnXoi5NtYuL88FQNgpqFUGXMLun34ljLSXEfvwySo=)',
          }}
        />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-background mb-6 font-sans">
              Explore Destinations
            </h1>
            <p className="text-lg text-background/80 leading-relaxed">
              Discover the diverse beauty of Pakistan - from majestic mountain ranges and serene valleys 
              to ancient heritage sites and vibrant cities. Find your perfect adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <DestinationsFilter 
            categories={filters.categories} 
            regions={filters.regions}
            currentCategory={params.category}
            currentRegion={params.region}
          />
          
          <Suspense fallback={<div className="text-center py-12">Loading destinations...</div>}>
            <DestinationsGrid destinations={destinations} />
          </Suspense>
        </div>
      </section>
    </div>
  )
}
