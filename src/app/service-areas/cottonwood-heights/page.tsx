import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in Cottonwood Heights, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in Cottonwood Heights, UT. Serving the "City between the canyons" with upscale east bench community expertise.',
}

const cityStats = {
  medianIncome: '$95,000',
  housingBuiltAfter2000: 'Mixed percentage',
  housingAge: 'Mixed 1970s-2010s',
  architecturalStyle: 'Upscale east bench contemporary',
  specialConsiderations: 'Corporate headquarters hub'
}

const recommendedDoors = [
  {
    type: 'Contemporary Steel',
    description: 'Modern flat-panel steel doors with clean lines perfect for Cottonwood Heights\' upscale east bench developments.',
    whyRecommended: 'Ideal for Cottonwood Heights\' contemporary architecture and professional community along the Wasatch foothills.',
    icon: Home
  },
  {
    type: 'Full-View Glass',
    description: 'Sleek full-view glass doors that complement modern architectural styles and showcase mountain views.',
    whyRecommended: 'Perfect for Cottonwood Heights\' upscale homes that take advantage of the spectacular canyon and mountain vistas.',
    icon: Home
  }
]

const funFacts = [
  {
    title: '"City Between the Canyons"',
    description: 'Uniquely positioned between Big and Little Cottonwood Canyons with spectacular access to world-class skiing and outdoor recreation.'
  },
  {
    title: 'Corporate Headquarters Hub',
    description: 'Home to major corporate offices including JetBlue Airways, Instructure, Extra Space Storage, Breeze Airways, and Dyno Nobel.'
  },
  {
    title: 'Celebrity Residents',
    description: 'Famous residents include musician Post Malone and former JetBlue CEO David Neeleman, reflecting the area\'s upscale appeal.'
  }
]

export default function CottonwoodHeightsPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscaper5.png"
        subtitle="Service Area"
        title="Cottonwood Heights, Utah"
        description="Professional garage door services for Cottonwood Heights' upscale east bench community, serving the 'City between the canyons' with mountain luxury."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving the
                <br />
                <span className="font-light">"City Between the Canyons"</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Cottonwood Heights is an exclusive Salt Lake County community of over 33,000 residents, uniquely 
                positioned between Big and Little Cottonwood Canyons along the prestigious east bench. Incorporated 
                in 2005, this relatively new city has quickly established itself as a premier destination for 
                professionals and executives, hosting major corporate headquarters and offering unparalleled access 
                to world-class outdoor recreation.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services cater to Cottonwood Heights' sophisticated community, serving upscale homes 
                with contemporary architecture that takes advantage of spectacular mountain and canyon views. From 
                corporate executives to celebrity residents, we provide premium service throughout this elevated 
                community that perfectly balances urban convenience with mountain luxury.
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
                <div className="text-lg font-thin text-primary mb-2">Upscale</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Executive</div>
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
              <span className="font-light">For Cottonwood Heights Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on Cottonwood Heights' upscale east bench character and mountain proximity, these garage door 
              styles complement the city's contemporary architecture and executive community lifestyle.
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
                    <strong>Why for Cottonwood Heights:</strong> {door.whyRecommended}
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
              Discover Cottonwood Heights
              <br />
              <span className="font-light">Executive Highlights</span>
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
                Cottonwood Heights
                <br />
                <span className="font-light">Executive Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Premium Service Standards</h4>
                    <p className="text-sm font-light text-secondary">
                      White-glove service approach designed for Cottonwood Heights' executive community and upscale neighborhood expectations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Mountain Climate Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized knowledge of mountain weather effects and altitude considerations for east bench properties.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Corporate Schedule Flexibility</h4>
                    <p className="text-sm font-light text-secondary">
                      Flexible scheduling options that accommodate busy executive schedules and corporate headquarters proximity.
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
              Ready to Serve Cottonwood Heights
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Premium garage door services for Cottonwood Heights' executive community, 
              specializing in upscale east bench homes between the canyons.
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
