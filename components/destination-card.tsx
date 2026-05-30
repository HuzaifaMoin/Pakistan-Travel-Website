import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import type { Destination } from '@/lib/types'

interface DestinationCardProps {
  destination: Destination
  featured?: boolean
}

export function DestinationCard({ destination, featured = false }: DestinationCardProps) {
  return (
    <Link href={`/destinations/${destination.slug}`}>
      <Card className={`group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-500 ${featured ? 'h-full' : ''}`}>
        <CardContent className="p-0 relative">
          <div className={`relative overflow-hidden ${featured ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
            <Image
              src={destination.image_url}
              alt={destination.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Category Badge */}
            <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full">
              {destination.category}
            </span>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-1.5 text-white/80 text-sm mb-2">
                <MapPin className="h-4 w-4" />
                <span>{destination.region}</span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 font-sans">
                {destination.name}
              </h3>
              <p className="text-white/80 text-sm line-clamp-2 mb-3">
                {destination.short_description}
              </p>
              <div className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                <span>Explore</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
