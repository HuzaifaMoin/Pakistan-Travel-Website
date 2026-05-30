import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DestinationCard } from '@/components/destination-card'
import type { Destination } from '@/lib/types'

interface FeaturedDestinationsProps {
  destinations: Destination[]
}

export function FeaturedDestinations({ destinations }: FeaturedDestinationsProps) {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Popular Destinations
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mt-2 font-sans text-balance">
              Discover Pakistan&apos;s
              <span className="text-primary"> Hidden Gems</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
              Explore the most breathtaking destinations that showcase the natural beauty 
              and cultural richness of Pakistan.
            </p>
          </div>
          <Button asChild variant="outline" className="self-start lg:self-auto">
            <Link href="/destinations">
              View All Destinations
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.slice(0, 3).map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination} 
              featured 
            />
          ))}
        </div>

        {/* Secondary Grid */}
        {destinations.length > 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8">
            {destinations.slice(3, 5).map((destination) => (
              <DestinationCard 
                key={destination.id} 
                destination={destination}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
