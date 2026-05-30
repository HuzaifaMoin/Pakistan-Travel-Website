import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ArrowLeft, MapPin, Calendar, Mountain, Cloud, Lightbulb, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Destination } from '@/lib/types'

export const revalidate = 3600

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>
}

async function getDestination(slug: string): Promise<Destination | null> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !data) {
    return null
  }

  return data
}

export async function generateMetadata({ params }: DestinationDetailPageProps) {
  const { slug } = await params
  const destination = await getDestination(slug)
  
  if (!destination) {
    return { title: 'Destination Not Found' }
  }

  return {
    title: `${destination.name} | Explore Pakistan`,
    description: destination.short_description,
  }
}

export default async function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const { slug } = await params
  const destination = await getDestination(slug)

  if (!destination) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] min-h-[400px]">
        <Image
          src={destination.image_url}
          alt={destination.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        
        {/* Back Button */}
        <div className="absolute top-24 lg:top-28 left-4 lg:left-8 z-10">
          <Button asChild variant="secondary" size="sm" className="backdrop-blur-sm">
            <Link href="/destinations">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Destinations
            </Link>
          </Button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="container mx-auto">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-accent text-accent-foreground rounded-full mb-4">
              {destination.category}
            </span>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 font-sans">
              {destination.name}
            </h1>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="h-5 w-5" />
              <span className="text-lg">{destination.region}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4 font-sans">About {destination.name}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {destination.description}
                </p>
              </div>

              {/* Highlights */}
              {destination.highlights && destination.highlights.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4 font-sans flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent" />
                    Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {destination.highlights.map((highlight, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Travel Tips */}
              {destination.travel_tips && destination.travel_tips.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4 font-sans flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    Travel Tips
                  </h3>
                  <ul className="space-y-3">
                    {destination.travel_tips.map((tip, index) => (
                      <li 
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="text-primary font-bold">{index + 1}.</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-28 space-y-6">
                <h3 className="text-lg font-bold text-foreground font-sans">Quick Facts</h3>
                
                <div className="space-y-4">
                  {destination.best_time_to_visit && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Best Time to Visit</p>
                        <p className="font-medium text-foreground">{destination.best_time_to_visit}</p>
                      </div>
                    </div>
                  )}

                  {destination.elevation && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Mountain className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Elevation</p>
                        <p className="font-medium text-foreground">{destination.elevation}</p>
                      </div>
                    </div>
                  )}

                  {destination.weather && (
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Cloud className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Weather</p>
                        <p className="font-medium text-foreground">{destination.weather}</p>
                      </div>
                    </div>
                  )}
                </div>

                <hr className="border-border" />

                <Button asChild className="w-full">
                  <Link href={`/contact?destination=${destination.name}`}>
                    Plan a Trip Here
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
