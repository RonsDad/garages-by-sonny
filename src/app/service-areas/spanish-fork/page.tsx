import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Spanish Fork, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Spanish Fork, UT. Serving Utah\'s first Icelandic settlement with rich cultural heritage.',
}

const cityStats = {
  medianIncome: '$72,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Mixed 1980s-2010s',
  architecturalStyle: 'Traditional suburban and historic',
  specialConsiderations: 'Rich cultural heritage community'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Spanish Fork\'s traditional suburban neighborhoods.',
    whyRecommended: 'Perfect for Spanish Fork\'s established family communities and traditional architectural styles throughout the city.',
    icon: Home
  },
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines ideal for newer residential developments.',
    whyRecommended: 'Excellent for Spanish Fork\'s newer construction areas and updated homes in this growing Utah Valley community.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'First Icelandic Settlement in America',
    description: 'Spanish Fork was the first permanent Icelandic settlement in the United States, established between 1855-1860 by Icelandic converts to the LDS Church.'
  },
  {
    title: 'Famous Festival of Colors',
    description: 'Home to the Sri Sri Radha Krishna Temple that hosts the renowned Festival of Colors (Holi), drawing thousands of visitors from across the country annually.'
  },
  {
    title: 'Historic Spanish Explorer Connection',
    description: 'Named after Spanish explorers Silvestre Vélez de Escalante and Francisco Atanasio Domínguez who traveled through the area in 1776.'
  }
]

export default function SpanishForkPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape2.png"
        subtitle="Service Area"
        title="Spanish Fork, Utah"
        description="Professional garage door services for Spanish Fork's culturally rich community, from historic Icelandic heritage to modern Utah Valley living."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Historic
                <br />
                <span className="font-light">Spanish Fork</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Spanish Fork is a culturally rich Utah County community of over 42,000 residents, uniquely positioned 
                in the heart of Utah Valley. Founded in 1851 and incorporated in 1855, Spanish Fork holds the 
                distinction of being America's first permanent Icelandic settlement, creating a diverse cultural 
                heritage that continues to thrive today.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to Spanish Fork's blend of historic charm and modern suburban growth. 
                From traditional family neighborhoods to newer developments, we provide reliable service throughout 
                this vibrant community known for its cultural celebrations and strong family values.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-muted p-6 rounded-lg text-center">
                <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-2xl font-thin text-primary mb-2">{cityStats.medianIncome}</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Median Household Income
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Mixed Era</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Traditional</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Cultural</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Community Character
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Garage Doors */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-thin mb-6">
              Recommended Garage Doors
              <br />
              <span className="font-light">For Spanish Fork Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Spanish Fork's rich cultural heritage and established suburban character, these garage door 
              styles complement both traditional family neighborhoods and newer residential developments throughout the city.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {recommendedDoors.map((door, index) => (
              <div key={index} className="bg-white p-8 rounded-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <door.icon className="w-6 h-6 text-primary" strokeWidth={1} />
                  </div>
                  <h3 className="text-xl font-light">{door.type}</h3>
                </div>
                <p className="text-secondary font-light mb-4 leading-relaxed">
                  {door.description}
                </p>
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-light text-secondary">
                    <strong>Why for Spanish Fork:</strong> {door.whyRecommended}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-thin mb-6">
              Discover Spanish Fork
              <br />
              <span className="font-light">Cultural Highlights</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {funFacts.map((fact, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-primary" strokeWidth={1} />
                </div>
                <h3 className="text-xl font-light mb-4">{fact.title}</h3>
                <p className="text-secondary font-light leading-relaxed">
                  {fact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Considerations */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Spanish Fork
                <br />
                <span className="font-light">Heritage Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Historic Community Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized service for Spanish Fork's blend of historic properties and traditional family neighborhoods.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Utah Valley Coverage</h4>
                    <p className="text-sm font-light text-secondary">
                      Convenient service location in the heart of Utah Valley with easy access throughout the Provo-Orem area.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Cultural Community Understanding</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach that respects Spanish Fork's rich cultural heritage and diverse community traditions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg">
              <h3 className="text-2xl font-light mb-6 text-center">Service Area Coverage</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Response Time</span>
                  <span className="text-primary font-light">Under 2 hours</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Emergency Service</span>
                  <span className="text-primary font-light">24/7 Available</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Local Projects</span>
                  <span className="text-primary font-light">75+ Completed</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-light">Warranty</span>
                  <span className="text-primary font-light">Full Coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-light mb-6">
              Ready to Serve Spanish Fork
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Spanish Fork's culturally rich community, 
              honoring both historic heritage and modern Utah Valley living.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                SCHEDULE SERVICE
              </a>
              <a 
                href="tel:8017035047"
                className="inline-flex items-center justify-center px-8 py-4 border border-white text-white text-sm font-light tracking-wider hover:bg-white hover:text-primary transition-all duration-500"
              >
                CALL 801.703.5047
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
