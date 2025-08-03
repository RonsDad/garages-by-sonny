import { Home, MapPin, DollarSign, Calendar, Users, Mountain } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Draper, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Draper, UT. Serving upscale planned communities with contemporary and craftsman designs.',
}

const cityStats = {
  medianIncome: '$130,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Newer subdivisions',
  architecturalStyle: 'Contemporary and craftsman',
  specialConsiderations: 'Hillside installations'
}

const recommendedDoors = [
  {
    type: 'Modern Flush/Plank',
    description: 'Minimalist doors with horizontal planks or flush panels in dark wood-look or composite materials.',
    whyRecommended: 'Perfect for contemporary homes, adding refined elegance to upscale neighborhoods.',
    icon: Home
  },
  {
    type: 'Full-View Glass',
    description: 'Contemporary doors with large glass panels framed by aluminum; provide natural light and modern aesthetic.',
    whyRecommended: 'Ideal for modern architecture, maximizing natural light in garage spaces.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Wood or composite doors with decorative hardware and cross-bracing details.',
    whyRecommended: 'Complements craftsman-style homes common in Draper\'s planned communities.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Silicon Slopes Hub',
    description: 'Draper is at the heart of Utah\'s Silicon Slopes tech corridor, home to many technology companies and startups.'
  },
  {
    title: 'Corner Canyon',
    description: 'World-class mountain biking and hiking trails right in the city\'s backyard, offering outdoor recreation at your doorstep.'
  },
  {
    title: 'Historic Fort Draper',
    description: 'Founded in 1849, the area has a rich pioneer history while embracing modern development and innovation.'
  }
]

export default function DraperPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape3.png"
        subtitle="Service Area"
        title="Draper, Utah"
        description="Premium garage door services for Draper's upscale planned communities and contemporary hillside homes."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Draper's
                <br />
                <span className="font-light">Premium Communities</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Draper represents Utah's finest in planned community living, with upscale neighborhoods 
                cascading along the foothills. Known for contemporary architecture, craftsman-inspired 
                designs, and stunning mountain views, Draper attracts discerning homeowners who 
                appreciate quality and innovation.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services match Draper's high standards, offering premium materials, 
                cutting-edge designs, and expert installation techniques perfect for hillside locations 
                and luxury home requirements.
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
                <div className="text-lg font-thin text-primary mb-2">2000+</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Most Housing Built
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Contemporary</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architectural Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Mountain className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Hillside</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Premium Location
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
              Premium Garage Doors
              <br />
              <span className="font-light">For Draper Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Draper's diverse architectural styles call for sophisticated garage door solutions that 
              complement both contemporary and craftsman designs while meeting the community's high standards.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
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
                    <strong>Why for Draper:</strong> {door.whyRecommended}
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
              Discover Draper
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
                Draper-Specific
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Hillside Installation Mastery</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized techniques for steep driveways and challenging terrain common in Draper's hillside communities.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Smart Home Integration</h4>
                    <p className="text-sm font-light text-secondary">
                      Advanced automation and smartphone connectivity for tech-savvy Draper residents.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Premium Material Options</h4>
                    <p className="text-sm font-light text-secondary">
                      High-end materials and custom finishes that match Draper's luxury home standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">HOA Compliance</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert knowledge of planned community guidelines and architectural standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg">
              <h3 className="text-2xl font-light mb-6 text-center">Premium Service Package</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Response Time</span>
                  <span className="text-primary font-light">Priority Service</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Installation Quality</span>
                  <span className="text-primary font-light">Premium Grade</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Material Options</span>
                  <span className="text-primary font-light">Luxury Selection</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Local Projects</span>
                  <span className="text-primary font-light">75+ Completed</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-light">Warranty</span>
                  <span className="text-primary font-light">Extended Coverage</span>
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
              Premium Service for Draper
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Luxury garage door solutions designed for Draper's sophisticated communities 
              and discerning homeowners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                SCHEDULE CONSULTATION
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
