import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Sandy, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Sandy, UT. Serving established neighborhoods with 1960s-80s ranch homes and mature trees.',
}

const cityStats = {
  medianIncome: '$111,000',
  housingBuiltAfter2000: 'Low percentage',
  housingAge: '1960s-80s primarily',
  architecturalStyle: 'Ranch and rambler homes',
  specialConsiderations: 'Older homes may need custom sizing'
}

const recommendedDoors = [
  {
    type: 'Raised-Panel Steel',
    description: 'Classic steel doors with raised rectangular panels; durable and low-maintenance.',
    whyRecommended: 'Perfect for mid-century ranch homes, offering durability and traditional appeal.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Wood or composite doors that emulate barn/coach-house doors with decorative hardware.',
    whyRecommended: 'Adds period charm to established neighborhoods with mature landscaping.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Rio Tinto Stadium',
    description: 'Home to Real Salt Lake Major League Soccer team, bringing professional sports excitement to the community.'
  },
  {
    title: 'Historic Bell Canyon',
    description: 'Sandy is gateway to Bell Canyon, offering hiking trails with stunning views of the Salt Lake Valley.'
  },
  {
    title: 'South Towne Center',
    description: 'Major shopping destination serving the south Salt Lake valley with over 140 stores and restaurants.'
  }
]

export default function SandyPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape2.png"
        subtitle="Service Area"
        title="Sandy, Utah"
        description="Professional garage door services for Sandy's established neighborhoods with mature homes and beautiful landscapes."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Sandy's
                <br />
                <span className="font-light">Established Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Sandy is a well-established suburb known for its ranch-style homes from the 1960s-80s, 
                large lots, and mature tree-lined streets. As one of Salt Lake County's most stable 
                communities, Sandy offers a perfect blend of suburban comfort and urban accessibility.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services are specially tailored to Sandy's unique housing characteristics, 
                with expertise in working with older homes that may require custom sizing or specialized 
                installation techniques.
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
                <div className="text-lg font-thin text-primary mb-2">1960s-80s</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Primary Housing Era
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Ranch Style</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Dominant Architecture
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Established</div>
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
              <span className="font-light">For Sandy Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Sandy's established architecture and mature neighborhoods, these garage door 
              styles perfectly complement the community's character while providing modern functionality.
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
                    <strong>Why for Sandy:</strong> {door.whyRecommended}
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
              Discover Sandy
              <br />
              <span className="font-light">Local Highlights</span>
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
                Sandy-Specific
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Custom Sizing Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Many Sandy homes have non-standard garage openings that require custom measurements and specialized tracks.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Mature Tree Considerations</h4>
                    <p className="text-sm font-light text-secondary">
                      We carefully navigate equipment around established landscaping and mature trees during installation.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Vintage Home Compatibility</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized experience with older electrical systems and structural considerations common in 1960s-80s construction.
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
                  <span className="text-primary font-light">50+ Completed</span>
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
              Ready to Serve Sandy
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services tailored specifically for Sandy's established neighborhoods 
              and unique home characteristics.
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
