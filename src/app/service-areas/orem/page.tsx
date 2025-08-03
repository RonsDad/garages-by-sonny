import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Orem, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Orem, UT. Serving "Family City USA" and Utah Valley University community with diverse housing needs.',
}

const cityStats = {
  medianIncome: '$78,000',
  housingBuiltAfter2000: 'Moderate percentage',
  housingAge: 'Mixed 1970s-2010s',
  architecturalStyle: 'Family homes and student housing',
  specialConsiderations: 'University community with diverse housing'
}

const recommendedDoors = [
  {
    type: 'Raised-Panel Steel',
    description: 'Durable steel doors with traditional raised rectangular panels; ideal for family neighborhoods.',
    whyRecommended: 'Perfect for established family homes throughout Orem, offering reliability and classic appeal.',
    icon: Home
  },
  {
    type: 'Modern Flush Doors',
    description: 'Clean, contemporary flat-panel doors that complement modern architectural styles.',
    whyRecommended: 'Ideal for newer developments and tech-savvy homeowners in this university and tech hub.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Family City USA',
    description: 'Orem proudly holds the nickname "Family City USA" reflecting its strong community focus and family-friendly environment.'
  },
  {
    title: 'Utah Valley University',
    description: 'Home to UVU with over 43,000 students, one of the largest and fastest-growing public universities in Utah.'
  },
  {
    title: 'Tech Innovation Hub',
    description: 'Birthplace of major companies including WordPerfect, Novell, Omniture (Adobe), Blendtec, and Chess.com.'
  }
]

export default function OremPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="Service Area"
        title="Orem, Utah"
        description="Professional garage door services for Orem's diverse family community, from established neighborhoods to university housing."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Family City
                <br />
                <span className="font-light">USA</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Orem is a vibrant family-oriented community known as "Family City USA," home to Utah Valley 
                University and a thriving tech sector. With over 98,000 residents, Orem combines the energy 
                of a university town with the stability of established family neighborhoods.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to Orem's diverse housing landscape, from traditional family 
                homes to modern developments, student housing complexes, and everything in between. We understand 
                the unique needs of this dynamic community.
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
                <div className="text-lg font-thin text-primary mb-2">University</div>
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
              <span className="font-light">For Orem Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Orem's diverse housing landscape and family-focused community, these garage door 
              styles serve both traditional family homes and modern developments throughout the city.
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
                    <strong>Why for Orem:</strong> {door.whyRecommended}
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
              Discover Orem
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
                Orem-Specific
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">University Community Support</h4>
                    <p className="text-sm font-light text-secondary">
                      Flexible service options for student housing, rental properties, and multi-unit residential complexes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Family-Friendly Scheduling</h4>
                    <p className="text-sm font-light text-secondary">
                      Service times that accommodate busy family schedules and school hours in this family-focused community.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Modern Tech Integration</h4>
                    <p className="text-sm font-light text-secondary">
                      Smart garage door solutions perfect for tech-savvy residents in this innovation hub community.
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
              Ready to Serve Orem
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services tailored for Family City USA's diverse community 
              of families, students, and tech professionals.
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
