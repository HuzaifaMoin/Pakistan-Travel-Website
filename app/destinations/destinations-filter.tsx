'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface DestinationsFilterProps {
  categories: string[]
  regions: string[]
  currentCategory?: string
  currentRegion?: string
}

export function DestinationsFilter({ 
  categories, 
  regions, 
  currentCategory, 
  currentRegion 
}: DestinationsFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleFilterChange = (type: 'category' | 'region', value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (value === 'All') {
      params.delete(type)
    } else {
      params.set(type, value)
    }
    
    router.push(`/destinations?${params.toString()}`)
  }

  return (
    <div className="mb-10 space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleFilterChange('category', 'All')}
            className={cn(
              !currentCategory && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
            )}
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange('category', category)}
              className={cn(
                currentCategory === category && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
              )}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Regions */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Region</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleFilterChange('region', 'All')}
            className={cn(
              !currentRegion && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
            )}
          >
            All Regions
          </Button>
          {regions.map((region) => (
            <Button
              key={region}
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange('region', region)}
              className={cn(
                currentRegion === region && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
              )}
            >
              {region}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
