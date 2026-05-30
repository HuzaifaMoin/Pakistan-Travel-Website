import { Mountain, Shield, Heart, Compass } from 'lucide-react'

const reasons = [
  {
    icon: Mountain,
    title: 'Majestic Landscapes',
    description: 'Home to five of the world\'s 8,000m peaks, including K2. Experience landscapes that will take your breath away.'
  },
  {
    icon: Shield,
    title: 'Rich Heritage',
    description: 'Explore 5,000 years of history through ancient civilizations, Mughal architecture, and UNESCO World Heritage Sites.'
  },
  {
    icon: Heart,
    title: 'Warm Hospitality',
    description: 'Experience the legendary Pakistani hospitality. Our people welcome travelers as honored guests.'
  },
  {
    icon: Compass,
    title: 'Adventure Awaits',
    description: 'From trekking the Karakoram Highway to exploring ancient bazaars, every day brings new adventures.'
  }
]

export function WhyPakistan() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why Choose Pakistan
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mt-2 font-sans text-balance">
            A Land Like No Other
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Pakistan offers an unparalleled travel experience with its diverse landscapes, 
            rich cultural heritage, and warm-hearted people.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="bg-card p-6 lg:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <reason.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 font-sans">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
