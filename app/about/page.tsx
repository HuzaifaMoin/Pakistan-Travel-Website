import Image from 'next/image'
import Link from 'next/link'
import { Users, Target, Award, Heart, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Happy Travelers' },
  { value: '50+', label: 'Destinations' },
  { value: '100%', label: 'Satisfaction' },
]

const values = [
  {
    icon: Heart,
    title: 'Passion for Travel',
    description: 'We are passionate about showcasing the beauty and culture of Pakistan to the world.'
  },
  {
    icon: Users,
    title: 'Local Expertise',
    description: 'Our team consists of local experts who know every hidden gem and secret spot.'
  },
  {
    icon: Target,
    title: 'Tailored Experiences',
    description: 'We create personalized itineraries that match your interests and travel style.'
  },
  {
    icon: Award,
    title: 'Quality Service',
    description: 'We maintain the highest standards of service and safety for all our travelers.'
  },
]

const team = [
  {
    name: 'M. Ammar',
    role: 'Founder & CEO',
    image: 'https://i.ibb.co/3yBn3PXg/Snapchat-350586126.jpg',
  },
  {
    name: 'Huzaifa Moin',
    role: 'Head of Operations',
    image: 'https://i.ibb.co/W4njNFnC/Whats-App-Image-2026-05-25-at-10-38-02-PM.jpg',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREVFvF5Yl6_VI6Sx_zl9I4VCoqm5ij-iY-PA&s)',
          }}
        >
          <div className="absolute inset-0 bg-foreground/90" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-background mt-2 mb-6 font-sans">
              Sharing Pakistan&apos;s Beauty with the World
            </h1>
            <p className="text-lg text-background/80 leading-relaxed">
              We are a team of passionate travelers and local experts dedicated to showing 
              you the true essence of Pakistan - its breathtaking landscapes, rich history, 
              and warm hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-2 font-sans">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="https://i.ytimg.com/vi/qxLtCbZi208/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLADPvZh5vEfGhPvDclvLFwggLuWow"
                  alt="Our Story"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-2xl -z-10" />
            </div>
            
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-6 font-sans">
                From Local Explorers to Your Travel Partners
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Explore Pakistan was born from a simple dream - to share the incredible beauty 
                  of our homeland with travelers from around the world. What started as personal 
                  adventures through the valleys and mountains of Pakistan grew into a mission 
                  to create unforgettable experiences for others.
                </p>
                <p>
                  Our founders, avid travelers themselves, noticed that Pakistan&apos;s tourism 
                  potential remained largely untapped. The stunning landscapes, ancient history, 
                  and legendary hospitality deserved to be experienced by more people.
                </p>
                <p>
                  Today, we combine local knowledge with professional tourism standards to 
                  offer authentic, safe, and memorable journeys through Pakistan&apos;s most 
                  beautiful destinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-2 font-sans">
              What Drives Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 font-sans">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Meet the Team
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-2 font-sans">
              The People Behind Your Adventures
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground font-sans">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-background mb-6 font-sans">
            Ready to Explore Pakistan?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Let us help you plan your perfect Pakistani adventure. Get in touch and 
            let&apos;s start creating memories together.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
