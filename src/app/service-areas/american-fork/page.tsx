import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in American Fork, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in American Fork, UT. Serving this historic Utah County community with reliable garage door solutions.',
}

const cityStats = {
  medianIncome: '$82,000',
  housingBuiltAfter2000: 'High percentage',
  housingAge: 'Mostly 1990s-2020s',
  architecturalStyle: 'Modern suburban and traditional',
  specialConsiderations: 'Historic downtown with modern suburbs'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement American Fork\'s traditional neighborhood character.',
    whyRecommended: 'Perfect for established neighborhoods and family homes throughout American Fork\'s historic districts.',
    icon: Home
  },
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines ideal for newer suburban developments.',
    whyRecommended: 'Ideal for American Fork\'s newer residential areas and modern family homes built after 2000.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Historic Railroad Town',
    description: 'American Fork was established in 1850 and became an important railroad junction, contributing to its growth and development.'
  },
  {
    title: 'Steel Days Festival',
    description: 'Home to the annual Steel Days celebration, one of Utah\'s largest community festivals celebrating the city\'s steel industry heritage.'
  },
  {
    title: 'Timpanogos Cave',
    description: 'Gateway to Timpanogos Cave National Monument, featuring beautiful limestone cave formations in the nearby mountains.'
  }
]

export default function AmericanForkPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="Service Area"
        title="American Fork, Utah"
        description="Professional garage door services for American Fork's growing community, from historic downtown to modern suburban neighborhoods."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Historic
                <br />
                <span className="font-light">American Fork</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                American Fork is a thriving Utah County community with deep historical roots and modern 
                suburban growth. With over 33,000 residents, this city perfectly balances its historic 
                downtown charm with contemporary family neighborhoods and growing commercial districts.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to American Fork's diverse housing landscape, from historic 
                homes in the downtown area to modern suburban developments. We understand the unique needs 
                of this community that values both tradition and progress.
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
                <div className="text-lg font-thin text-primary mb-2">Mixed</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Styles
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Historic</div>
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
              <span className="font-light">For American Fork Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on American Fork's blend of historic charm and modern suburban development, these garage door 
              styles complement both traditional and contemporary homes throughout the community.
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
                    <strong>Why for American Fork:</strong> {door.whyRecommended}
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
              Discover American Fork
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
                American Fork
                <br />
                <span className="font-light">Service Expertise</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Historic Home Specialists</h4>
                    <p className="text-sm font-light text-secondary">
                      Expert installation and repair services that respect the character of American Fork's historic properties.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Modern Suburban Solutions</h4>
                    <p className="text-sm font-light text-secondary">
                      Contemporary garage door systems perfect for American Fork's newer residential developments.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Community-Focused Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Local expertise and personalized service that understands American Fork's unique community character.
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
                  <span className="text-primary font-light">50+ Completed</span>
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
              Ready to Serve American Fork
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services tailored for American Fork's historic charm 
              and modern suburban lifestyle.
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
