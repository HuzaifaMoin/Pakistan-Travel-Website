import { DestinationCard } from '@/components/destination-card'
import type { Destination } from '@/lib/types'

interface DestinationsGridProps {
  destinations: Destination[]
}

export function DestinationsGrid({ destinations }: DestinationsGridProps) {
  if (destinations.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">
          No destinations found matching your criteria.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {destinations.map((destination) => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </div>
  )
}
