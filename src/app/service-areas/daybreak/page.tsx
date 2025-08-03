import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Daybreak, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Daybreak, UT. Serving this master-planned community in South Jordan with contemporary neighborhoods and family amenities.',
}

const cityStats = {
  medianIncome: '$120,000',
  housingBuiltAfter2000: '100%',
  housingAge: 'All 2000s-2020s construction',
  architecturalStyle: 'Master-planned contemporary',
  specialConsiderations: 'New urbanist design'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines that perfectly complement Daybreak\'s contemporary master-planned architecture.',
    whyRecommended: 'Ideal for Daybreak\'s new urbanist design aesthetic and contemporary home styles throughout this thoughtfully planned community.',
    icon: Home
  },
  {
    type: 'Full-View Glass',
    description: 'Sleek full-view glass garage doors that showcase modern design while taking advantage of Daybreak\'s scenic mountain and lake views.',
    whyRecommended: 'Perfect for Daybreak\'s upscale homes and contemporary architecture that emphasizes open living and connection to the outdoors.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Award-Winning Master Plan',
    description: 'Utah\'s largest master-planned community, designed with new urbanist principles including walkable neighborhoods, mixed-use development, and extensive trail systems.'
  },
  {
    title: 'Oquirrh Lake Centerpiece',
    description: 'Features a stunning 110-acre freshwater lake as the community\'s centerpiece, offering water recreation, fishing, and scenic beauty unique among Utah developments.'
  },
  {
    title: 'Sustainable Living Focus',
    description: 'Built with sustainability in mind, featuring energy-efficient homes, extensive open space preservation, and environmentally conscious development practices throughout.'
  }
]

export default function DaybreakPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Daybreak.png"
        subtitle="Service Area"
        title="Daybreak, Utah"
        description="Professional garage door services for Daybreak's master-planned community, serving this contemporary South Jordan development with scenic lake views and modern amenities."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Daybreak's
                <br />
                <span className="font-light">Master-Planned Excellence</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Daybreak stands as Utah's premier master-planned community, representing the pinnacle of 
                contemporary suburban design and new urbanist principles. Located in South Jordan, this 
                award-winning development centers around the stunning 110-acre Oquirrh Lake, creating a 
                unique residential experience that combines modern living with scenic natural beauty and 
                thoughtfully designed amenities throughout its walkable neighborhoods.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services celebrate Daybreak's innovative design, providing contemporary 
                solutions that complement this community's modern architectural standards and sustainable 
                living focus. From lakefront homes to family neighborhoods, we serve residents throughout 
                this exceptional development that successfully balances urban convenience with resort-style 
                living and environmental consciousness.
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
                <div className="text-lg font-thin text-primary mb-2">All New</div>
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
                <div className="text-lg font-thin text-primary mb-2">Planned</div>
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
              <span className="font-light">For Daybreak Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Daybreak's master-planned contemporary design and new urbanist architecture, these garage door 
              styles complement the community's modern aesthetic and scenic lakefront setting.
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
                    <strong>Why for Daybreak:</strong> {door.whyRecommended}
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
              Discover Daybreak
              <br />
              <span className="font-light">Master-Plan Highlights</span>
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
                Daybreak
                <br />
                <span className="font-light">Contemporary Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Master-Plan Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized knowledge of master-planned community requirements and contemporary architectural standards throughout Daybreak.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach designed for newer homes and contemporary garage door systems with modern technology and features.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Premium Community Standards</h4>
                    <p className="text-sm font-light text-secondary">
                      White-glove service delivery that meets Daybreak's upscale community expectations and HOA requirements.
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
                  <span className="text-primary font-light">Under 90 minutes</span>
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
                  <span className="text-primary font-light">Premium Coverage</span>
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
              Ready to Serve Daybreak
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Premium garage door services for Daybreak's master-planned community, 
              providing contemporary solutions for Utah's premier lakefront development.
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
