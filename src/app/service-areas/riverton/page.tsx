import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Riverton, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Riverton, UT. Serving this rapidly growing southwestern Salt Lake Valley community.',
}

const cityStats = {
  medianIncome: '$95,000',
  housingBuiltAfter2000: 'Very high percentage',
  housingAge: 'Mostly 1980s-2020s',
  architecturalStyle: 'Modern suburban developments',
  specialConsiderations: 'Rapid growth and new construction'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines that complement Riverton\'s newer suburban architecture.',
    whyRecommended: 'Perfect for Riverton\'s modern subdivisions and contemporary homes built during the city\'s rapid growth period.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Stylish carriage-house doors that add elegant curb appeal to upscale neighborhood developments.',
    whyRecommended: 'Ideal for Riverton\'s premium residential areas and planned communities throughout the city.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'From Gardnerville to Riverton',
    description: 'Originally called "Gardnerville" after early settler Archibald Gardner, the name was changed to Riverton after the nearby Jordan River.'
  },
  {
    title: 'Explosive Growth Story',
    description: 'Population exploded from 2,820 in 1970 to over 45,000 today, making it one of Salt Lake County\'s fastest-growing cities.'
  },
  {
    title: 'Modern Healthcare Hub',
    description: 'Home to Intermountain Riverton Hospital, serving the rapidly growing southwest Salt Lake Valley with state-of-the-art medical facilities.'
  }
]

export default function RivertonPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Scenary.png"
        subtitle="Service Area"
        title="Riverton, Utah"
        description="Professional garage door services for Riverton's thriving suburban community in southwest Salt Lake Valley."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Growing
                <br />
                <span className="font-light">Riverton</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Riverton is one of Salt Lake County's most dynamic communities, transforming from agricultural 
                farmland to a thriving suburban city of over 45,000 residents. Located in the rapidly growing 
                southwestern corner of Salt Lake Valley, Riverton offers modern amenities and convenient access 
                to both Salt Lake City and Utah County.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services support Riverton's continued growth with reliable solutions for new 
                construction, established neighborhoods, and everything in between. We understand the needs of 
                this modern suburban community and provide service that matches its quality standards.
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
                <div className="text-lg font-thin text-primary mb-2">Modern</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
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
              <span className="font-light">For Riverton Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Riverton's modern suburban character and contemporary home designs, these garage door 
              styles perfectly complement the city's quality construction and aesthetic standards.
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
                    <strong>Why for Riverton:</strong> {door.whyRecommended}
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
              Discover Riverton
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
                Riverton-Specific
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Specialists</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert installation services for Riverton's ongoing development and new home construction projects.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Modern Suburban Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Contemporary garage door systems that match Riverton's modern suburban lifestyle and quality expectations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Rapid Response Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Fast emergency service covering all of Riverton's neighborhoods and planned communities.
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
                  <span className="text-primary font-light">100+ Completed</span>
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
              Ready to Serve Riverton
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services tailored for Riverton's modern suburban community 
              and continued growth in southwest Salt Lake Valley.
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
