import { Home, MapPin, DollarSign, Calendar, Users, Building } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Murray, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Murray, UT. Serving established inner-ring suburb with ranch and split-level homes.',
}

const cityStats = {
  medianIncome: '$88,000',
  housingBuiltAfter2000: '12%',
  housingAge: '1950s-70s primarily',
  architecturalStyle: 'Ranch and split-level',
  specialConsiderations: 'Mid-century character'
}

const recommendedDoors = [
  {
    type: 'Raised-Panel Steel',
    description: 'Classic steel doors with raised rectangular panels; durable and low-maintenance.',
    whyRecommended: 'Perfect match for Murray\'s mid-century ranch and split-level homes, offering reliability and traditional appeal.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Wood or composite doors with decorative hardware that add character and charm.',
    whyRecommended: 'Enhances curb appeal of brick bungalows and adds personality to established neighborhoods.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Historic City Center',
    description: 'Murray\'s downtown area features historic buildings and has become a vibrant mixed-use district with shops, restaurants, and entertainment.'
  },
  {
    title: 'Fashion Place Mall',
    description: 'Home to one of Utah\'s premier shopping destinations, serving the greater Salt Lake Valley with over 100 stores.'
  },
  {
    title: 'Murray Park',
    description: 'The city\'s crown jewel, featuring 120 acres of recreation facilities, including golf, swimming, and extensive walking trails.'
  }
]

export default function MurrayPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscaper5.png"
        subtitle="Service Area"
        title="Murray, Utah"
        description="Reliable garage door services for Murray's established neighborhoods and classic mid-century homes."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Murray's
                <br />
                <span className="font-light">Established Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Murray is a well-established inner-ring suburb that perfectly balances residential 
                charm with urban convenience. With most homes built between the 1950s and 1970s, 
                Murray features classic ranch, split-level, and brick bungalow architecture that 
                defines mid-century suburban living.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services honor Murray's architectural heritage while providing 
                modern reliability and energy efficiency for these time-tested homes.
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
                <div className="text-lg font-thin text-primary mb-2">1950s-70s</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Era
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Mid-Century</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Building className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Inner-Ring</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Suburb Location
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
              Ideal Garage Doors
              <br />
              <span className="font-light">For Murray Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Murray's mid-century architecture calls for garage door solutions that respect 
              the established character while providing modern functionality and durability.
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
                    <strong>Why for Murray:</strong> {door.whyRecommended}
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
              Discover Murray
              <br />
              <span className="font-light">Community Highlights</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {funFacts.map((fact, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building className="w-8 h-8 text-primary" strokeWidth={1} />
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
                Murray-Specific
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Mid-Century Home Specialists</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert knowledge of 1950s-70s construction methods, electrical systems, and structural considerations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Energy Efficiency Upgrades</h4>
                    <p className="text-sm font-light text-secondary">
                      Modern insulated doors that improve energy efficiency while maintaining classic aesthetics.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Neighborhood Character Preservation</h4>
                    <p className="text-sm font-light text-secondary">
                      Careful selection of styles and colors that enhance rather than detract from established streetscapes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg">
              <h3 className="text-2xl font-light mb-6 text-center">Established Service Record</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Response Time</span>
                  <span className="text-primary font-light">Under 2 Hours</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Local Experience</span>
                  <span className="text-primary font-light">15+ Years</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Murray Projects</span>
                  <span className="text-primary font-light">200+ Completed</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Warranty Coverage</span>
                  <span className="text-primary font-light">Full Protection</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-light">Customer Satisfaction</span>
                  <span className="text-primary font-light">98%+</span>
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
              Trusted Service for Murray
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Reliable garage door solutions that honor Murray's established character 
              while providing modern convenience and efficiency.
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
