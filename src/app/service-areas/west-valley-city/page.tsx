import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in West Valley City, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in West Valley City, UT. Serving Utah\'s second-largest city with diverse neighborhoods and communities.',
}

const cityStats = {
  medianIncome: '$58,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Mixed 1960s-2010s',
  architecturalStyle: 'Diverse suburban neighborhoods',
  specialConsiderations: 'Large multicultural community'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that serve the established neighborhoods throughout West Valley City.',
    whyRecommended: 'Perfect for the diverse mix of established suburban homes across West Valley City\'s four historic communities.',
    icon: Home
  },
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors ideal for newer developments and updated properties.',
    whyRecommended: 'Excellent for West Valley City\'s ongoing development and modernization projects throughout the expanding city.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s Second-Largest City',
    description: 'With over 140,000 residents, West Valley City is Utah\'s second-most populous city after Salt Lake City.'
  },
  {
    title: 'Four Communities United',
    description: 'Formed in 1980 by merging four unincorporated areas: Granger, Hunter, Chesterfield, and Redwood into one unified city.'
  },
  {
    title: '2002 Olympics Ice Hockey Venue',
    description: 'The Maverik Center served as the official venue for men\'s and women\'s ice hockey during the 2002 Olympic Winter Games.'
  }
]

export default function WestValleyCityPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Daybreak.png"
        subtitle="Service Area"
        title="West Valley City, Utah"
        description="Professional garage door services for Utah's second-largest city, serving diverse communities across West Valley's expansive neighborhoods."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Second-Largest City</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                West Valley City is a vibrant, diverse community of over 140,000 residents, making it Utah's 
                second-most populous city. Located in Salt Lake County with convenient access to major 
                transportation corridors, West Valley City represents the successful merger of four historic 
                communities—Granger, Hunter, Chesterfield, and Redwood—into one thriving metropolitan area.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services span West Valley City's extensive residential areas, from established 
                mid-century neighborhoods to modern developments. With our motto "Progress as promised," we provide 
                reliable service across all neighborhoods in this dynamic, multicultural community.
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
                <div className="text-lg font-thin text-primary mb-2">Metropolitan</div>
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
              <span className="font-light">For West Valley City Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on West Valley City's diverse housing landscape and multicultural community, these garage door 
              styles complement the wide range of architectural styles found throughout Utah's second-largest city.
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
                    <strong>Why for West Valley City:</strong> {door.whyRecommended}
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
              Discover West Valley City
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
                West Valley City
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Large-Scale Service Coverage</h4>
                    <p className="text-sm font-light text-secondary">
                      Comprehensive service across Utah's second-largest city, covering all neighborhoods from Granger to Hunter.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Multicultural Community Support</h4>
                    <p className="text-sm font-light text-secondary">
                      Bilingual service options and cultural understanding for West Valley City's diverse population.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Major Transportation Access</h4>
                    <p className="text-sm font-light text-secondary">
                      Strategic service routes via I-215, Bangerter Highway, and TRAX Green Line for efficient citywide coverage.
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
              Ready to Serve West Valley City
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Utah's second-largest city, 
              serving diverse communities across West Valley's expansive metropolitan area.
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
