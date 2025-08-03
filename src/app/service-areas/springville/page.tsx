import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Springville, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Springville, UT. Serving "Art City" with its rich cultural heritage and artistic community.',
}

const cityStats = {
  medianIncome: '$68,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Mixed 1970s-2010s',
  architecturalStyle: 'Traditional suburban with artistic flair',
  specialConsiderations: 'Art City cultural community'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Springville\'s established family neighborhoods and artistic community character.',
    whyRecommended: 'Perfect for Springville\'s traditional suburban homes and the cultural aesthetic that defines "Art City."',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Elegant carriage-house doors that add sophisticated curb appeal matching Springville\'s artistic heritage.',
    whyRecommended: 'Ideal for Springville\'s art-focused community where aesthetics and cultural beauty are highly valued.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s "Art City"',
    description: 'Home to Utah\'s oldest museum for visual fine arts (1937) and birthplace of renowned sculptor Cyrus Dallin, with Main Street dotted with bronze statues.'
  },
  {
    title: 'World Folkfest Host',
    description: 'Hosts the annual Springville World Folkfest where folk dance groups from around the world perform at the outdoor amphitheater.'
  },
  {
    title: 'Historic Hobble Creek Origins',
    description: 'Originally named Hobble Creek after a horse lost iron hobbles (restraints) while an exploration team was camped by the creek in 1849.'
  }
]

export default function SpringvillePage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape3.png"
        subtitle="Service Area"
        title="Springville, Utah"
        description="Professional garage door services for Springville's artistic community, serving 'Art City' with cultural heritage and Utah Valley charm."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">"Art City"</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Springville is a culturally rich Utah County community of over 35,000 residents, proudly known as 
                "Art City" for its exceptional commitment to the visual arts. Settled in 1850 and incorporated in 
                1853, Springville is home to Utah's oldest museum for visual fine arts and boasts a Main Street 
                adorned with bronze sculptures from renowned local artists.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services celebrate Springville's artistic heritage while serving this vibrant Utah 
                Valley bedroom community. From traditional family neighborhoods to newer developments, we provide 
                reliable service throughout this culturally significant city that values both beauty and craftsmanship 
                in all aspects of community life.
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
                <div className="text-lg font-thin text-primary mb-2">Artistic</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Cultural</div>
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
              <span className="font-light">For Springville Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Springville's artistic heritage and commitment to visual beauty, these garage door 
              styles complement "Art City's" aesthetic values and established suburban character.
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
                    <strong>Why for Springville:</strong> {door.whyRecommended}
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
              Discover Springville
              <br />
              <span className="font-light">Cultural Highlights</span>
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
                Springville
                <br />
                <span className="font-light">Artistic Excellence</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Aesthetic-Focused Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding Springville's commitment to visual beauty and providing garage doors that enhance curb appeal.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Cultural Community Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach that respects Springville's artistic heritage and cultural significance as "Art City."
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Utah Valley Access</h4>
                    <p className="text-sm font-light text-secondary">
                      Strategic location in Utah Valley with convenient access to Provo-Orem metropolitan area.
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
                  <span className="text-primary font-light">85+ Completed</span>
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
              Ready to Serve Springville
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Springville's artistic community, 
              honoring "Art City's" commitment to beauty and cultural excellence.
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
