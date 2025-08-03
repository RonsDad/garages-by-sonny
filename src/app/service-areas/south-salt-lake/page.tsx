import { Home, MapPin, DollarSign, Calendar, Users, Wrench } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'Garage Door Services in South Salt Lake, Utah | Garages by Sonny',
  description: 'Professional garage door repair and installation services in South Salt Lake, UT. Serving this diverse Salt Lake County community with established neighborhoods and urban character.',
}

const cityStats = {
  medianIncome: '$55,000',
  housingBuiltAfter2000: 'Lower percentage',
  housingAge: 'Mostly 1940s-1970s',
  architecturalStyle: 'Urban working-class',
  specialConsiderations: 'Dense urban development'
}

const recommendedDoors = [
  {
    type: 'Raised-Panel Steel',
    description: 'Durable raised-panel steel doors that provide excellent security and value for South Salt Lake\'s established urban neighborhoods.',
    whyRecommended: 'Perfect for South Salt Lake\'s practical urban community that needs reliable, secure garage doors for densely developed neighborhoods.',
    icon: Home
  },
  {
    type: 'Traditional Sectional',
    description: 'Classic sectional garage doors that offer dependable performance and easy maintenance for busy urban households.',
    whyRecommended: 'Ideal for South Salt Lake\'s working families who need straightforward, reliable garage door solutions in urban settings.',
    icon: Home
  }
]

const funFacts = [
  {
    title: 'Historic Urban Community',
    description: 'One of Salt Lake County\'s oldest incorporated cities, established in 1938 as an independent community with its own distinct urban character and working-class heritage.'
  },
  {
    title: 'Cultural Diversity Hub',
    description: 'Home to one of Utah\'s most diverse populations, with significant Latino, Pacific Islander, and refugee communities creating a vibrant multicultural atmosphere.'
  },
  {
    title: 'Strategic Urban Location',
    description: 'Centrally located with excellent transit access and proximity to downtown Salt Lake City, serving as an affordable urban living option with city convenience.'
  }
]

export default function SouthSaltLakePage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="Service Area"
        title="South Salt Lake, Utah"
        description="Professional garage door services for South Salt Lake's urban community, serving this diverse Salt Lake County city with established neighborhoods and working-class character."
      />

      {/* City Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Serving South Salt Lake's
                <br />
                <span className="font-light">Historic Urban Community</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                South Salt Lake stands as one of Salt Lake County's most established urban communities, 
                incorporated in 1938 with a rich working-class heritage and distinctive character. This 
                diverse city serves as home to one of Utah's most multicultural populations, with vibrant 
                Latino, Pacific Islander, and refugee communities that have created a dynamic urban 
                atmosphere while maintaining strong neighborhood bonds and community pride.
              </p>
              <p className="text-lg font-light text-secondary leading-relaxed">
                Our garage door services honor South Salt Lake's practical urban character, providing 
                reliable and secure solutions for this community that values quality workmanship and 
                honest service. From established neighborhoods to updated properties, we serve families 
                throughout this historic Salt Lake County city that exemplifies urban diversity and 
                the hardworking spirit that defines authentic community living.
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
                <div className="text-lg font-thin text-primary mb-2">Urban</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Architecture Style
                </p>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1} />
                <div className="text-lg font-thin text-primary mb-2">Diverse</div>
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
              <span className="font-light">For South Salt Lake Homes</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-3xl mx-auto">
              Based on South Salt Lake's urban character and established neighborhood focus, these garage door 
              options provide reliable security and performance for dense urban living environments.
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
                    <strong>Why for South Salt Lake:</strong> {door.whyRecommended}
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
              Discover South Salt Lake
              <br />
              <span className="font-light">Urban Highlights</span>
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
                South Salt Lake
                <br />
                <span className="font-light">Urban Service</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Urban Environment Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Specialized knowledge of urban garage door challenges including space constraints and security considerations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Multicultural Community Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Respectful service approach that honors South Salt Lake's diverse community and works with families from all cultural backgrounds.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Accessible Urban Service</h4>
                    <p className="text-sm font-light text-secondary">
                      Efficient service delivery adapted for urban density with convenient scheduling and competitive pricing for working families.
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
                  <span className="text-primary font-light">275+ Completed</span>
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
              Ready to Serve South Salt Lake
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Reliable garage door services for South Salt Lake's urban community, 
              providing quality solutions for diverse neighborhoods and working families.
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
