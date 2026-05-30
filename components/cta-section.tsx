import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYLA8hKVpj23XZLwtoI-6OSvDN-urvxLmBmQ&s)',
        }}
      >
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 font-sans text-balance">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed">
            Let us help you plan the perfect trip to Pakistan. Whether you&apos;re seeking adventure, 
            culture, or natural beauty, we&apos;ll create an unforgettable experience just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              variant="secondary"
              className="text-base px-8 h-12"
            >
              <Link href="/contact">
                Plan Your Trip
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="text-base px-8 h-12 border-primary-foreground/40 text-primary-foreground bg-transparent hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <Link href="/destinations">
                Browse Destinations
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
