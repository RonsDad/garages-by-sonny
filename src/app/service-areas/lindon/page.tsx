import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Lindon, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Lindon, UT. Serving this charming Utah County community with small-town character and family neighborhoods.',
}

const cityStats = {
  medianIncome: '$95,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Mostly 1990s-2010s',
  architecturalStyle: 'Contemporary suburban',
  specialConsiderations: 'Small-town charm with growth'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors that complement Lindon\'s newer suburban developments and contemporary home styles.',
    whyRecommended: 'Perfect for Lindon\'s growing community with contemporary architecture and newer construction throughout this Utah County city.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Traditional carriage-house doors that add charm to family neighborhoods while maintaining small-town character.',
    whyRecommended: 'Ideal for Lindon\'s family-oriented community that values both modern convenience and traditional neighborhood charm.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Small-Town Charm',
    description: 'One of Utah County\'s smaller cities that has maintained its intimate, small-town character while experiencing steady residential growth and development.'
  },
  {
    title: 'Utah Valley Location',
    description: 'Strategically located in Utah Valley with convenient access to both Provo and Salt Lake City, offering suburban tranquility with urban accessibility.'
  },
  {
    title: 'Family-Centered Growth',
    description: 'Known for its family-friendly development patterns and community-oriented growth that prioritizes residential neighborhoods and quality of life.'
  }
]

export default function LindonPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape3.png"
        subtitle="Service Area"
        title="Lindon, Utah"
        description="Professional garage door services for Lindon's growing community, serving this charming Utah County city with small-town character and contemporary neighborhoods."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Lindon's
                <br />
                <span className="font-light">Small-Town Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Lindon represents the perfect balance of small-town charm and modern suburban convenience in 
                Utah County. This intimate community has experienced thoughtful residential growth while 
                maintaining its family-centered character and close-knit neighborhood feel. Located in the 
                heart of Utah Valley, Lindon offers residents the tranquility of a smaller city with 
                convenient access to the broader Wasatch Front region.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services celebrate Lindon's unique character, serving this growing community 
                where contemporary suburban development meets traditional small-town values. From newer 
                family neighborhoods to established areas, we provide expert service throughout this 
                Utah County community that successfully balances growth with maintaining its distinctive 
                charm and quality of life focus.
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
              <span className="font-light">For Lindon Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Lindon's contemporary suburban character and small-town charm, these garage door 
              styles complement the city's newer developments and family-oriented neighborhood atmosphere.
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
                    <strong>Why for Lindon:</strong> {door.whyRecommended}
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
              Discover Lindon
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
                Lindon
                <br />
                <span className="font-light">Community Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Small-Town Personal Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Personalized service approach that matches Lindon's small-town character and community-oriented values.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Utah County Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized knowledge of Utah County communities and Lindon's specific neighborhood characteristics and needs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Growing Community Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Service adapted for Lindon's steady growth and contemporary home construction while honoring community character.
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
              Ready to Serve Lindon
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Lindon's growing community, 
              combining small-town personal service with professional excellence.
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
