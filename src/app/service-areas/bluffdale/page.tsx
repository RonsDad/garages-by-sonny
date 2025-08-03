import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Bluffdale, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Bluffdale, UT. Serving this rapidly growing dual-county community with Jordan River charm.',
}

const cityStats = {
  medianIncome: '$78,000',
  housingBuiltAfter2000: 'Very high percentage',
  housingAge: 'Mostly 1990s-2020s',
  architecturalStyle: 'Contemporary suburban',
  specialConsiderations: 'Multi-county jurisdiction'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines perfect for Bluffdale\'s newer suburban developments.',
    whyRecommended: 'Ideal for Bluffdale\'s contemporary housing growth and newer construction throughout this dual-county community.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Family-friendly carriage-house doors that add traditional charm to suburban neighborhoods.',
    whyRecommended: 'Perfect for Bluffdale\'s established family communities that value both style and the area\'s historic rural character.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Explosive Growth Story',
    description: 'Population exploded from just 1,300 residents in 1980 to over 17,000 in 2020 - representing over 1,200% growth in four decades.'
  },
  {
    title: 'Dual-County Jurisdiction',
    description: 'Unique city that spans both Salt Lake County and Utah County, named for its geographic features of bluffs and dales along the Jordan River.'
  },
  {
    title: 'Historic Orrin Porter Rockwell Connection',
    description: 'Home to land once owned by famous frontier lawman Orrin Porter Rockwell, including the historic Hot Springs Hotel and Brewery from 1858.'
  }
]

export default function BluffdalePage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="Service Area"
        title="Bluffdale, Utah"
        description="Professional garage door services for Bluffdale's growing community, serving this unique dual-county city along the Jordan River corridor."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Bluffdale's
                <br />
                <span className="font-light">Dual-County Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Bluffdale is a unique Utah community of over 17,000 residents that spans both Salt Lake and 
                Utah counties, representing one of the most dramatic growth stories in the region. Named for 
                its geographic features of bluffs and dales along the Jordan River, Bluffdale has transformed 
                from a small agricultural community of 1,300 residents in 1980 to a thriving suburban city.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to Bluffdale's rapid residential expansion, serving families 
                in contemporary neighborhoods while honoring the area's historic character. From the Jordan 
                River Parkway Trail to modern parks and developments, we provide reliable service throughout 
                this strategically located community that bridges two major Utah counties.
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
                <div className="text-lg font-thin text-primary mb-2">Recent</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Contemporary</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Growing</div>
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
              <span className="font-light">For Bluffdale Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Bluffdale's contemporary suburban growth and unique dual-county character, these garage door 
              styles complement the city's modern developments and family-oriented neighborhoods.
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
                    <strong>Why for Bluffdale:</strong> {door.whyRecommended}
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
              Discover Bluffdale
              <br />
              <span className="font-light">Community Highlights</span>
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
                Bluffdale
                <br />
                <span className="font-light">Growth Specialists</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Dual-County Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding Bluffdale's unique position spanning Salt Lake and Utah counties with specialized service protocols.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Rapid Growth Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized installation services for Bluffdale's ongoing residential expansion and new construction projects.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Jordan River Corridor Access</h4>
                    <p className="text-sm font-light text-secondary">
                      Strategic location along the Jordan River corridor with convenient access to both Salt Lake and Utah valleys.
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
                  <span className="text-primary font-light">90+ Completed</span>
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
              Ready to Serve Bluffdale
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Bluffdale's growing community, 
              specializing in contemporary suburban developments across dual counties.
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
