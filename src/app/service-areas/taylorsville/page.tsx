import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Taylorsville, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Taylorsville, UT. Serving Utah\'s Centennial City with reliable garage door solutions.',
}

const cityStats = {
  medianIncome: '$65,000',
  housingBuiltAfter2000: 'Moderate percentage',
  housingAge: 'Mixed 1970s-2000s',
  architecturalStyle: 'Suburban and established neighborhoods',
  specialConsiderations: 'Diverse housing from different eras'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Taylorsville\'s established suburban neighborhoods.',
    whyRecommended: 'Perfect for the mix of mid-century and traditional homes throughout Taylorsville\'s diverse communities.',
    icon: Home
  },
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines ideal for newer residential developments.',
    whyRecommended: 'Ideal for Taylorsville\'s newer construction and updated homes in this growing centennial city.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s Centennial City',
    description: 'Taylorsville earned this nickname by incorporating in 1996, exactly 100 years after Utah achieved statehood.'
  },
  {
    title: 'Historic Camp Kearns Legacy',
    description: 'The area was influenced by nearby Camp Kearns, a major WWII training base that housed 40,000 troops and became Utah\'s third-largest city during the war.'
  },
  {
    title: 'Two Communities United',
    description: 'Taylorsville was formed by combining the historic communities of Taylorsville and Bennion, approved by over 70% of voters in 1995.'
  }
]

export default function TaylorsvillePage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape4.png"
        subtitle="Service Area"
        title="Taylorsville, Utah"
        description="Professional garage door services for Utah's Centennial City, serving diverse neighborhoods in the heart of Salt Lake Valley."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Centennial City</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Taylorsville is a vibrant Salt Lake County community of over 60,000 residents, strategically 
                located in the middle of Salt Lake Valley. Known as "Utah's Centennial City" for incorporating 
                in 1996—exactly 100 years after Utah statehood—Taylorsville combines the historic communities 
                of Taylorsville and Bennion into one thriving city.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to Taylorsville's diverse housing landscape, from established 
                mid-century neighborhoods to newer suburban developments. With convenient access to Interstate 215 
                and Bangerter Highway, we provide reliable service throughout this central valley location.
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
                <div className="text-lg font-thin text-primary mb-2">Diverse</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Styles
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Suburban</div>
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
              <span className="font-light">For Taylorsville Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Taylorsville's diverse housing landscape and established suburban character, these garage door 
              styles complement both traditional neighborhoods and newer residential developments throughout the city.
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
                    <strong>Why for Taylorsville:</strong> {door.whyRecommended}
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
              Discover Taylorsville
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
                Taylorsville
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Diverse Housing Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert service for Taylorsville's wide range of housing types, from established mid-century homes to newer construction.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Central Valley Access</h4>
                    <p className="text-sm font-light text-secondary">
                      Conveniently located service routes via Interstate 215 and Bangerter Highway for fast response times.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Community-Focused Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Personalized service that understands Taylorsville's unique character as Utah's Centennial City.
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
                  <span className="text-primary font-light">125+ Completed</span>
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
              Ready to Serve Taylorsville
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services tailored for Utah's Centennial City, 
              serving diverse neighborhoods in the heart of Salt Lake Valley.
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
