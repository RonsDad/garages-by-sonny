import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Bountiful, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Bountiful, UT. Serving this established Davis County community with family-oriented neighborhoods and mountain views.',
}

const cityStats = {
  medianIncome: '$85,000',
  housingBuiltAfter2000: 'Mixed percentage',
  housingAge: 'Established 1950s-2000s mix',
  architecturalStyle: 'Traditional family neighborhoods',
  specialConsiderations: 'Davis County location'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Bountiful\'s established family neighborhoods and traditional home styles.',
    whyRecommended: 'Perfect for Bountiful\'s family-oriented community with traditional architectural styles and established neighborhood character.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Elegant carriage-house doors that add sophisticated charm to updated homes with mountain backdrop views.',
    whyRecommended: 'Ideal for Bountiful\'s scenic setting with mountain views and homes that balance traditional charm with modern updates.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Historic Davis County Seat',
    description: 'One of Utah\'s oldest established communities north of Salt Lake City, founded by early Mormon pioneers with rich agricultural heritage.'
  },
  {
    title: 'Mountain View Community',
    description: 'Nestled against the Wasatch Mountains with spectacular views and easy access to outdoor recreation while maintaining suburban family character.'
  },
  {
    title: 'Family-Oriented Excellence',
    description: 'Known for excellent schools, family-friendly neighborhoods, and strong community traditions that have made it a desirable place to raise families for generations.'
  }
]

export default function BountifulPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Scenary.png"
        subtitle="Service Area"
        title="Bountiful, Utah"
        description="Professional garage door services for Bountiful's established community, serving this historic Davis County city with family-oriented excellence."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Bountiful's
                <br />
                <span className="font-light">Historic Family Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Bountiful stands as one of Utah's most cherished family communities, established by Mormon pioneers 
                in the mid-1800s in scenic Davis County. With its prime location nestled against the dramatic 
                Wasatch Mountains, this historic city has maintained its reputation as an ideal place to raise 
                families while offering spectacular mountain views and easy access to both urban amenities and 
                outdoor recreation.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services honor Bountiful's rich heritage while serving this well-established 
                community known for its excellent schools, traditional neighborhoods, and strong family values. 
                From historic homes to modern updates, we provide expert service throughout this prestigious 
                Davis County community where generations of families have chosen to call home.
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
                <div className="text-lg font-thin text-primary mb-2">Established</div>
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
                <div className="text-lg font-thin text-primary mb-2">Family</div>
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
              <span className="font-light">For Bountiful Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Bountiful's established family community character and traditional neighborhood styles, these garage door 
              options complement the city's historic charm and mountain setting.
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
                    <strong>Why for Bountiful:</strong> {door.whyRecommended}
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
              Discover Bountiful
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
                Bountiful
                <br />
                <span className="font-light">Family Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Davis County Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized service knowledge for Davis County's unique requirements and Bountiful's established community standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Family-Friendly Scheduling</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach designed around family schedules and Bountiful's community-oriented lifestyle and values.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Mountain Climate Considerations</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding of mountain weather patterns and seasonal considerations for homes with Wasatch Mountain exposure.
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
              Ready to Serve Bountiful
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Bountiful's family community, 
              honoring this historic Davis County city with reliable craftsmanship.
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
