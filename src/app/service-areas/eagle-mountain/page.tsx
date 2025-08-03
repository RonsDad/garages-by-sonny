import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Eagle Mountain, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Eagle Mountain, UT. Serving this rapidly growing master-planned community with young families.',
}

const cityStats = {
  medianIncome: '$68,000',
  housingBuiltAfter2000: 'Extremely high percentage',
  housingAge: 'Mostly 2000s-2020s',
  architecturalStyle: 'Master-planned community',
  specialConsiderations: 'Young family destination'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines perfect for Eagle Mountain\'s master-planned community developments.',
    whyRecommended: 'Ideal for Eagle Mountain\'s predominantly new construction and contemporary home designs throughout this rapidly expanding planned community.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Family-friendly carriage-house doors that add charm and curb appeal to suburban neighborhoods.',
    whyRecommended: 'Perfect for Eagle Mountain\'s family-oriented communities where young families value both style and functionality.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Remarkable Growth Story',
    description: 'Population exploded from just 2,157 residents in 2000 to over 43,000 in 2020 - representing over 1,900% growth in two decades.'
  },
  {
    title: 'Historic Pony Express Trail',
    description: 'Home to authentic sites along the original Pony Express trail and ancient 1,800-year-old Fremont Indian petroglyphs carved into local boulders.'
  },
  {
    title: 'Utah\'s Youngest Community',
    description: 'Has the youngest median age in Utah at just 20.3 years, with nearly 50% of residents under 18, reflecting its status as a family destination.'
  }
]

export default function EagleMountainPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape4.png"
        subtitle="Service Area"
        title="Eagle Mountain, Utah"
        description="Professional garage door services for Eagle Mountain's master-planned community, serving young families in Utah's fastest-growing new development."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Master-Planned Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Eagle Mountain is Utah's premier master-planned community success story, transforming from just 
                2,157 residents in 2000 to over 43,000 today. Incorporated in 1996 by visionary developers who 
                purchased 8,000 acres in Cedar Valley, Eagle Mountain has become the epitome of modern suburban 
                planning with the youngest median age in Utah at just 20.3 years.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services specialize in Eagle Mountain's new construction landscape, serving young 
                families in thoughtfully designed neighborhoods. From the historic Pony Express trail sites to 
                modern amenities like the Mountain Ranch Bike Park, we provide reliable service throughout this 
                dynamic, family-focused community that represents the future of Utah suburban living.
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
                <div className="text-lg font-thin text-primary mb-2">Planned</div>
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
              <span className="font-light">For Eagle Mountain Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Eagle Mountain's master-planned community character and new construction focus, these garage door 
              styles perfectly complement the city's thoughtful design and family-oriented neighborhoods.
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
                    <strong>Why for Eagle Mountain:</strong> {door.whyRecommended}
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
              Discover Eagle Mountain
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
                Eagle Mountain
                <br />
                <span className="font-light">Family Specialists</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Experts</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized installation services for Eagle Mountain's ongoing master-planned development and new home construction.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Young Family Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Family-friendly service approaches designed for Eagle Mountain's young demographic and busy household schedules.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Cedar Valley Coverage</h4>
                    <p className="text-sm font-light text-secondary">
                      Comprehensive service across Eagle Mountain's expansive 50+ square mile planned community areas.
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
                  <span className="text-primary font-light">200+ Completed</span>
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
              Ready to Serve Eagle Mountain
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Eagle Mountain's master-planned community, 
              specializing in new construction and young family neighborhoods.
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
