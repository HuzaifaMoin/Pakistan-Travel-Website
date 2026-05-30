import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-contain bg-center bg-no-repeat bg-[length:92%]"
        style={{
          backgroundImage: 'url(https://yourexamcoach.com/wp-content/uploads/2025/05/This-post-is-about-city-nicknames-of-Paistan-and-this-picture-shows-famous-sites-of-cities-in-pakistan-1-1-1024x345.webp)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 animate-pulse" style={{ animationDuration: '4s' }} />

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center text-white pt-20">
        <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20">
          Discover the Land of Wonders
        </span>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-sans text-balance">
          Experience the Magic of
          <span className="block text-accent mt-2">Pakistan</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          From the towering peaks of the Karakoram to ancient Mughal heritage, 
          embark on an unforgettable journey through breathtaking landscapes and rich cultural traditions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="text-base px-8 h-12">
            <Link href="/destinations">
              Explore Destinations
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
          {[
            { value: '8', label: 'Stunning Destinations' },
            { value: '5', label: 'UNESCO Sites' },
            { value: '8000m+', label: 'Highest Peaks' },
            { value: '5000+', label: 'Years of History' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-accent mb-1 font-sans">
                {stat.value}
              </div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/80 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
