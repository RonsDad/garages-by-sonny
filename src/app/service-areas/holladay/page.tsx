import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Holladay, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Holladay, UT. Serving Utah\'s oldest continuously inhabited settlement with historic charm and upscale character.',
}

const cityStats = {
  medianIncome: '$105,000',
  housingBuiltAfter2000: 'Mixed percentage',
  housingAge: 'Historic to contemporary mix',
  architecturalStyle: 'Fine old homes with wooded lots',
  specialConsiderations: 'Historic preservation focus'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Holladay\'s fine old homes and established neighborhood character.',
    whyRecommended: 'Perfect for Holladay\'s historic homes and traditional architecture, maintaining the community\'s distinguished character.',
    icon: Home
  },
  {
    type: 'Carriage-House Style',
    description: 'Elegant carriage-house doors that add sophisticated charm to upscale properties with heavily wooded lots.',
    whyRecommended: 'Ideal for Holladay\'s upscale homes where preservation of character and aesthetic excellence are highly valued.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s Oldest Continuous Settlement',
    description: 'Founded in 1847 by John Holladay and the Mississippi Company, it\'s the oldest continuously inhabited settlement in Utah since Salt Lake City was briefly abandoned in 1857.'
  },
  {
    title: 'Notable Residents',
    description: 'Home to prominent figures including former presidential candidate and senator Mitt Romney, reflecting the community\'s prestigious appeal.'
  },
  {
    title: 'Historic Shopping Pioneer',
    description: 'Home to Utah\'s first enclosed shopping mall, Cottonwood Mall (1960s-2007), which pioneered the modern shopping center concept in the state.'
  }
]

export default function HolladayPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Daybreak.png"
        subtitle="Service Area"
        title="Holladay, Utah"
        description="Professional garage door services for Holladay's historic community, serving Utah's oldest continuously inhabited settlement with distinguished character."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Historic Pioneer Settlement</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Holladay is Utah's most historically significant community, established in 1847 by John Holladay 
                and the Mississippi Company of Mormon pioneers. As the oldest continuously inhabited settlement 
                in Utah, this distinguished Salt Lake County city of nearly 32,000 residents has maintained its 
                prestigious character through careful preservation of its fine old homes, heavily wooded lots, 
                and commitment to controlled commercial development.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services honor Holladay's rich heritage while serving this upscale community 
                known for its notable residents and established neighborhoods. From historic properties to 
                contemporary homes, we provide expert service throughout this prestigious area where preservation 
                of character and aesthetic excellence remain paramount community values.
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
                <div className="text-lg font-thin text-primary mb-2">Historic</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Distinguished</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Prestigious</div>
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
              <span className="font-light">For Holladay Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Holladay's historic character and commitment to preserving fine old homes, these garage door 
              styles complement the community's distinguished architecture and upscale neighborhood standards.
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
                    <strong>Why for Holladay:</strong> {door.whyRecommended}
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
              Discover Holladay
              <br />
              <span className="font-light">Historic Highlights</span>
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
                Holladay
                <br />
                <span className="font-light">Heritage Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Historic Property Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized knowledge of historic home requirements and preservation standards for Holladay's fine old properties.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Upscale Service Standards</h4>
                    <p className="text-sm font-light text-secondary">
                      Premium service approach designed for Holladay's distinguished community and high neighborhood standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Character Preservation Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding of Holladay's commitment to preserving community character and aesthetic excellence.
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
                  <span className="text-primary font-light">175+ Completed</span>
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
              Ready to Serve Holladay
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Holladay's historic community, 
              honoring Utah's oldest settlement with distinguished craftsmanship.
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
