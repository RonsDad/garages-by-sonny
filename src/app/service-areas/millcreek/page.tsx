import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Millcreek, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Millcreek, UT. Serving Utah\'s newest major city with diverse suburban neighborhoods and educational excellence.',
}

const cityStats = {
  medianIncome: '$75,000',
  housingBuiltAfter2000: 'Mixed percentage',
  housingAge: 'Post-WWII suburban mix',
  architecturalStyle: 'Diverse suburban neighborhoods',
  specialConsiderations: 'Newest major city incorporation'
}

const recommendedDoors = [
  {
    type: 'Traditional Raised-Panel',
    description: 'Classic raised rectangular panel doors that complement Millcreek\'s established suburban neighborhoods and diverse architectural styles.',
    whyRecommended: 'Perfect for Millcreek\'s varied suburban communities across Canyon Rim, East Mill Creek, and Mount Olympus areas.',
    icon: Home
  },
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors ideal for updated homes and newer construction throughout the growing city.',
    whyRecommended: 'Excellent for Millcreek\'s modernizing neighborhoods and homes updated since the 2016 incorporation.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Utah\'s Newest Major City',
    description: 'Incorporated on December 28, 2016, Millcreek became Utah\'s newest major city with over 63,000 residents, making it the fifth-largest city in Salt Lake County.'
  },
  {
    title: 'Educational Excellence Hub',
    description: 'Home to Western Governors University, a pioneering online university, reflecting the community\'s commitment to innovative education and technology.'
  },
  {
    title: 'Invention Heritage',
    description: 'Birthplace of notable innovations including Nathaniel Baldwin, inventor of modern headphones, showcasing the area\'s creative and entrepreneurial spirit.'
  }
]

export default function MillcreekPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape2.png"
        subtitle="Service Area"
        title="Millcreek, Utah"
        description="Professional garage door services for Millcreek's diverse community, serving Utah's newest major city with established suburban excellence."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Newest Major City</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Millcreek is Utah's remarkable newest major city, incorporated on December 28, 2016, transforming 
                from Salt Lake County's most populous unincorporated area into a thriving community of over 63,000 
                residents. With roots dating to 1848 when early settlers including Mary Fielding Smith established 
                the area, Millcreek evolved from rural farmland into diverse suburban neighborhoods following 
                World War II expansion.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services celebrate Millcreek's unique character, serving four distinct community 
                councils - Canyon Rim, East Mill Creek, Millcreek, and Mount Olympus - each with its own identity. 
                From established post-war suburbia to modern updates, we provide expert service throughout this 
                dynamic community that successfully balanced growth with local control to become Utah's fifth-largest 
                Salt Lake County city.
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
                <div className="text-lg font-thin text-primary mb-2">Post-War</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Housing Development
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Diverse</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Educational</div>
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
              <span className="font-light">For Millcreek Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Millcreek's diverse suburban character and four distinct community areas, these garage door 
              styles complement the city's varied architectural styles and established neighborhood identities.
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
                    <strong>Why for Millcreek:</strong> {door.whyRecommended}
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
              Discover Millcreek
              <br />
              <span className="font-light">Innovation Highlights</span>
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
                Millcreek
                <br />
                <span className="font-light">Community Specialists</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Multi-Neighborhood Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding Millcreek's four distinct community councils and their unique characteristics and service needs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New City Adaptation</h4>
                    <p className="text-sm font-light text-secondary">
                      Service approach adapted for Utah's newest major city and its evolving municipal services and community growth.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Educational Community Focus</h4>
                    <p className="text-sm font-light text-secondary">
                      Service designed for Millcreek's educational community including Western Governors University faculty and students.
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
                  <span className="text-primary font-light">225+ Completed</span>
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
              Ready to Serve Millcreek
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Millcreek's diverse community, 
              serving Utah's newest major city with established excellence.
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
