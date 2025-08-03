import { Home, MapPin, DollarSign, Calendar, Users, Zap } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Lehi, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Lehi, UT. Serving Utah\'s rapidly developing tech hub with modern tract homes.',
}

const cityStats = {
  medianIncome: '$95,000',
  housingBuiltAfter2000: '68.6%',
  housingAge: 'Mostly new construction',
  architecturalStyle: '2-story tract homes',
  specialConsiderations: 'New developments'
}

const recommendedDoors = [
  {
    type: 'Full-View Glass',
    description: 'Contemporary doors with large glass panels framed by aluminum; provide natural light and modern aesthetic.',
    whyRecommended: 'Perfect for Lehi\'s modern tract homes, emphasizing the community\'s tech-forward identity.',
    icon: Home
  },
  {
    type: 'Modern Flush/Plank',
    description: 'Minimalist doors with horizontal planks or flush panels in contemporary finishes.',
    whyRecommended: 'Complements new construction with clean, modern lines that suit young professional families.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Silicon Slopes Capital',
    description: 'Home to major tech companies including Adobe, Microsoft, and Oracle, earning the nickname "Silicon Slopes" for Utah\'s tech boom.'
  },
  {
    title: 'Fastest Growing City',
    description: 'One of Utah\'s fastest-growing cities, with population nearly tripling since 2000 due to tech industry expansion.'
  },
  {
    title: 'Thanksgiving Point',
    description: 'World-class destination featuring gardens, museums, and golf courses, making Lehi a premier family community.'
  }
]

export default function LehiPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape4.png"
        subtitle="Service Area"
        title="Lehi, Utah"
        description="Modern garage door solutions for Lehi's booming tech community and new family neighborhoods."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving Lehi's
                <br />
                <span className="font-light">Tech Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Lehi represents Utah's technological future, with rapid development driven by major tech 
                companies and young professional families. With over 68% of housing built after 2000, 
                Lehi features predominantly new, two-story tract homes designed for modern living.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services are designed for Lehi's contemporary lifestyle, offering 
                smart integration, modern aesthetics, and efficient installation that matches 
                the pace of this dynamic community.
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
                <div className="text-lg font-thin text-primary mb-2">68.6%</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Built After 2000
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Home className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">2-Story</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Tract Homes
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Zap className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Tech Hub</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Silicon Slopes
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
              Modern Garage Doors
              <br />
              <span className="font-light">For Lehi Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Lehi's new construction and tech-savvy residents call for contemporary garage door 
              solutions that emphasize modern aesthetics and smart functionality.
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
                    <strong>Why for Lehi:</strong> {door.whyRecommended}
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
              Discover Lehi
              <br />
              <span className="font-light">Innovation Hub</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {funFacts.map((fact, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-primary" strokeWidth={1} />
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
                Lehi-Specific
                <br />
                <span className="font-light">Service Advantages</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">New Construction Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Streamlined installation process for new tract homes with standardized openings and modern electrical systems.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Smart Technology Integration</h4>
                    <p className="text-sm font-light text-secondary">
                      Advanced automation solutions perfect for tech-savvy professionals who value convenience and connectivity.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Fast Installation Times</h4>
                    <p className="text-sm font-light text-secondary">
                      Efficient service that respects busy professional schedules with quick turnaround times.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg">
              <h3 className="text-2xl font-light mb-6 text-center">Tech-Forward Service</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Online Scheduling</span>
                  <span className="text-primary font-light">Available</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Smart Integration</span>
                  <span className="text-primary font-light">Specialized</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Installation Time</span>
                  <span className="text-primary font-light">Same Day</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-light">Local Projects</span>
                  <span className="text-primary font-light">100+ Completed</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-light">Response Time</span>
                  <span className="text-primary font-light">Under 2 Hours</span>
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
              Tech-Smart Service for Lehi
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Modern garage door solutions designed for Lehi's innovative tech community 
              and growing families.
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
