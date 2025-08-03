import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in South Jordan, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in South Jordan, UT. Serving this affluent family community including the Daybreak development.',
}

const cityStats = {
  medianIncome: '$104,597',
  housingBuiltAfter2000: 'Very high percentage',
  housingAge: 'Mostly 1990s-2020s',
  architecturalStyle: 'Modern planned communities',
  specialConsiderations: 'High-end family neighborhoods'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines that complement South Jordan\'s upscale planned communities.',
    whyRecommended: 'Perfect for South Jordan\'s high-quality modern developments and contemporary home designs throughout the city.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Premium carriage-house doors that add sophisticated curb appeal to luxury residential areas.',
    whyRecommended: 'Ideal for South Jordan\'s affluent neighborhoods and the upscale Daybreak Community development.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'First City with Two LDS Temples',
    description: 'South Jordan was the first municipality in the world to have two LDS temples: the Jordan River Utah Temple (1981) and Oquirrh Mountain Utah Temple (2009).'
  },
  {
    title: 'Massive Daybreak Development',
    description: 'Home to the 4,200-acre Daybreak Community, one of the largest master-planned developments in the American West with over 20,000 planned homes.'
  },
  {
    title: 'Historic Railroad Tragedy Site',
    description: 'Site of one of America\'s worst school bus accidents in 1938, which led to federal laws requiring buses to stop at railroad crossings.'
  }
]

export default function SouthJordanPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="Service Area"
        title="South Jordan, Utah"
        description="Professional garage door services for South Jordan's affluent family community, from historic neighborhoods to the modern Daybreak development."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Affluent
                <br />
                <span className="font-light">South Jordan</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                South Jordan is a thriving Salt Lake County community of over 77,000 residents, known for its 
                excellent schools, family-friendly atmosphere, and high quality of life. Founded in 1859 and 
                historically an agricultural town, South Jordan has transformed into one of Utah's most desirable 
                bedroom communities with a median household income exceeding $104,000.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to South Jordan's upscale residential developments, from established 
                family neighborhoods to the expansive Daybreak Community. With convenient access to TRAX light rail 
                and major transportation corridors, we provide premium service to this prestigious community.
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
                <div className="text-lg font-thin text-primary mb-2">Modern</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Upscale</div>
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
              <span className="font-light">For South Jordan Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on South Jordan's affluent community character and modern planned developments, these garage door 
              styles complement the city's high-quality construction and sophisticated residential architecture.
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
                    <strong>Why for South Jordan:</strong> {door.whyRecommended}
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
              Discover South Jordan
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
                South Jordan
                <br />
                <span className="font-light">Premium Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Daybreak Community Specialists</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert service for the massive Daybreak development and other planned communities throughout South Jordan.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">High-End Installation Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Premium garage door systems that match South Jordan's affluent community standards and quality expectations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Transit-Connected Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Convenient access via TRAX Red Line and FrontRunner for efficient service delivery throughout the city.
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
                  <span className="text-primary font-light">150+ Completed</span>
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
              Ready to Serve South Jordan
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Premium garage door services for South Jordan's affluent family community, 
              serving both established neighborhoods and the expanding Daybreak development.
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
