import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Kearns, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Kearns, UT. Serving this diverse Salt Lake County community with affordable neighborhoods and working families.',
}

const cityStats = {
  medianIncome: '$65,000',
  housingBuiltAfter2000: 'Lower percentage',
  housingAge: 'Mostly 1950s-1980s',
  architecturalStyle: 'Working-class suburban',
  specialConsiderations: 'Diverse community focus'
}

const recommendedDoors = [
  {
    type: 'Raised-Panel Steel',
    description: 'Reliable raised-panel steel doors that offer excellent value and durability for Kearns\' established neighborhoods and working families.',
    whyRecommended: 'Perfect for Kearns\' practical community that values quality, affordability, and long-lasting performance in their home improvements.',
    icon: Home
  },
  {
    type: 'Traditional Sectional',
    description: 'Classic sectional garage doors that provide dependable service and straightforward maintenance for busy households.',
    whyRecommended: 'Ideal for Kearns\' hardworking families who need reliable, low-maintenance garage door solutions that deliver consistent performance.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Diverse Community Hub',
    description: 'One of Utah\'s most culturally diverse communities, with residents representing many different ethnic backgrounds and creating a vibrant multicultural atmosphere.'
  },
  {
    title: 'Working-Class Heritage',
    description: 'Established as an affordable suburban community for working families, maintaining its character as a practical, down-to-earth neighborhood with strong community bonds.'
  },
  {
    title: 'West Valley Location',
    description: 'Strategically located in the heart of Salt Lake County\'s west side, providing convenient access to employment centers while maintaining affordable living options.'
  }
]

export default function KearnsPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape4.png"
        subtitle="Service Area"
        title="Kearns, Utah"
        description="Professional garage door services for Kearns' diverse community, serving this working-class Salt Lake County neighborhood with reliable, affordable solutions."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Kearns'
                <br />
                <span className="font-light">Diverse Working Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Kearns stands as one of Salt Lake County's most culturally diverse and hardworking communities, 
                representing the authentic spirit of practical suburban living. This established neighborhood 
                has long served as an affordable option for working families, creating a vibrant multicultural 
                atmosphere where residents from many different backgrounds have built strong community bonds 
                and shared neighborhood pride.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services honor Kearns' practical character, providing reliable and affordable 
                solutions for this community that values quality workmanship and honest service. From established 
                homes to updated properties, we serve families throughout this diverse Salt Lake County 
                neighborhood that exemplifies the hardworking spirit and community solidarity that makes 
                Utah communities strong.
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
                <div className="text-lg font-thin text-primary mb-2">Practical</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Diverse</div>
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
              <span className="font-light">For Kearns Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Kearns' practical community character and working-family focus, these garage door 
              options provide reliable performance and excellent value for established neighborhood homes.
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
                    <strong>Why for Kearns:</strong> {door.whyRecommended}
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
              Discover Kearns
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
                Kearns
                <br />
                <span className="font-light">Community Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Value-Focused Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach emphasizing excellent value, quality workmanship, and affordable solutions for Kearns' working families.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Diverse Community Understanding</h4>
                    <p className="text-sm font-light text-secondary">
                      Respectful service that honors Kearns' multicultural community and works with families from all backgrounds.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Practical Solutions Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Emphasis on reliable, low-maintenance garage door solutions that work well for busy working families and established homes.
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
              Ready to Serve Kearns
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Reliable garage door services for Kearns' diverse community, 
              providing quality solutions that working families can count on.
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
