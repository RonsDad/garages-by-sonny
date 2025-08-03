import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Herriman, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Herriman, UT. Serving Utah\'s fastest-growing city with new construction and family communities.',
}

const cityStats = {
  medianIncome: '$78,000',
  housingBuiltAfter2000: 'Extremely high percentage',
  housingAge: 'Mostly 2000s-2020s',
  architecturalStyle: 'New construction suburban',
  specialConsiderations: 'Explosive population growth'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines perfect for Herriman\'s new construction developments.',
    whyRecommended: 'Ideal for Herriman\'s predominantly new construction and contemporary home designs throughout the rapidly growing city.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Stylish carriage-house doors that add elegant curb appeal to new suburban neighborhoods.',
    whyRecommended: 'Perfect for Herriman\'s family-oriented communities and planned developments built during the city\'s growth boom.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s Fastest-Growing City',
    description: 'Population exploded from just 1,523 in 2000 to over 55,000 in 2020 - a staggering 3,520% increase in two decades.'
  },
  {
    title: 'Real Salt Lake Training Center',
    description: 'Home to Zions Bank Real Academy, the training facility for Real Salt Lake MLS team, featuring a 5,000-seat stadium.'
  },
  {
    title: 'Young Family Community',
    description: 'Has Utah\'s youngest median age at 24.7 years, with 44% of residents under 18, reflecting its status as a new family destination.'
  }
]

export default function HerrimanPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscaper5.png"
        subtitle="Service Area"
        title="Herriman, Utah"
        description="Professional garage door services for Utah's fastest-growing city, serving new construction and young family communities throughout Herriman."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Fastest-Growing City</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Herriman is a remarkable Salt Lake County success story, transforming from a small rural community 
                of 1,523 residents in 2000 to over 55,000 today—representing one of the most dramatic population 
                explosions in Utah history. Founded in 1851 and incorporated in 1999, Herriman has become the 
                epitome of modern suburban growth in the Salt Lake Valley.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services specialize in Herriman's predominantly new construction landscape, serving 
                young families in modern subdivisions and planned communities. With the youngest median age in Utah 
                at just 24.7 years, we provide reliable service for this dynamic, family-focused community.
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
                <div className="text-lg font-thin text-primary mb-2">New</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Modern</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Young Families</div>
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
              <span className="font-light">For Herriman Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Herriman's new construction character and modern suburban development, these garage door 
              styles perfectly complement the city's contemporary architecture and family-oriented communities.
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
                    <strong>Why for Herriman:</strong> {door.whyRecommended}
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
              Discover Herriman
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
                Herriman
                <br />
                <span className="font-light">Growth Specialists</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Experts</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized installation services for Herriman's ongoing development boom and new home construction projects.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Young Family Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Family-friendly service approaches designed for Herriman's young demographic and busy household schedules.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Expanding Service Area</h4>
                    <p className="text-sm font-light text-secondary">
                      Comprehensive coverage across all of Herriman's new neighborhoods and continued annexation areas.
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
                  <span className="text-primary font-light">175+ Completed</span>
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
              Ready to Serve Herriman
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Utah's fastest-growing city, 
              specializing in new construction and young family communities.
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
