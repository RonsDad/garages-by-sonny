import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Saratoga Springs, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Saratoga Springs, UT. Serving one of Utah\'s fastest-growing cities with new construction communities.',
}

const cityStats = {
  medianIncome: '$85,000',
  housingBuiltAfter2000: 'Extremely high percentage',
  housingAge: 'Mostly 2000s-2020s',
  architecturalStyle: 'New construction master-planned',
  specialConsiderations: 'Explosive population growth'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines perfect for Saratoga Springs\' new construction developments.',
    whyRecommended: 'Ideal for Saratoga Springs\' predominantly new construction and contemporary home designs throughout the rapidly expanding city.',
    icon: Home
  },
  {
    type: 'Full-View Glass',
    description: 'Sleek full-view glass doors that complement modern architectural styles with maximum natural light.',
    whyRecommended: 'Perfect for Saratoga Springs\' upscale lakefront communities and modern master-planned developments with contemporary aesthetics.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Explosive Growth Story',
    description: 'Population exploded from just 1,003 residents in 2000 to over 37,000 in 2020 - representing over 3,600% growth in two decades.'
  },
  {
    title: 'Historic Hot Springs Resort',
    description: 'Named after Beck\'s Saratoga Springs resort (1884), which featured natural hot springs and was a popular tourist destination along Utah Lake.'
  },
  {
    title: 'Newest LDS Temple',
    description: 'Home to the newly dedicated Saratoga Springs Utah Temple (2023), serving the rapidly growing communities along the Utah Lake corridor.'
  }
]

export default function SaratogaSpringsPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/Scenary.png"
        subtitle="Service Area"
        title="Saratoga Springs, Utah"
        description="Professional garage door services for Saratoga Springs' booming new construction community, serving Utah's fastest-growing lakefront city."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Utah's
                <br />
                <span className="font-light">Fastest-Growing City</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Saratoga Springs is Utah's remarkable growth success story, transforming from a tiny community of 
                just 1,003 residents in 2000 to over 37,000 today. Incorporated in 1997 and achieving city status 
                in 2001, this Utah County community represents one of the most dramatic population expansions in 
                Utah history, situated beautifully along the northwestern shores of Utah Lake.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services specialize in Saratoga Springs' predominantly new construction landscape, 
                serving young families in modern master-planned communities. With natural hot springs heritage and 
                contemporary lakefront living, we provide reliable service for this dynamic, rapidly expanding city.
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
                <div className="text-lg font-thin text-primary mb-2">New</div>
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
                <div className="text-lg font-thin text-primary mb-2">Lakefront</div>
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
              <span className="font-light">For Saratoga Springs Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Saratoga Springs' new construction character and modern lakefront development, these garage door 
              styles perfectly complement the city's contemporary architecture and upscale master-planned communities.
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
                    <strong>Why for Saratoga Springs:</strong> {door.whyRecommended}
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
              Discover Saratoga Springs
              <br />
              <span className="font-light">Growth Highlights</span>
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
                Saratoga Springs
                <br />
                <span className="font-light">Growth Specialists</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Experts</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized installation services for Saratoga Springs' ongoing development boom and new home construction projects.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Lakefront Community Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Understanding the unique needs of Utah Lake communities and moisture considerations for lakefront properties.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Rapid Response Coverage</h4>
                    <p className="text-sm font-light text-secondary">
                      Comprehensive service across all of Saratoga Springs' expanding neighborhoods and continued development areas.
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
                  <span className="text-primary font-light">125+ Completed</span>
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
              Ready to Serve Saratoga Springs
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Expert garage door services for Utah's fastest-growing city, 
              specializing in new construction and lakefront communities.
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
