import Image from 'next/image'
import { Award, Users, Clock, Shield, Wrench, Home } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

export const metadata = {
  title: 'About Garages by Sonny | Utah\'s Premier Garage Door Company',
  description: 'Learn about our 15+ years of experience providing exceptional garage door services throughout Utah. Family-owned, locally trusted, professionally delivered.',
}

const teamMembers = [
  {
    name: 'Sonny Rodriguez',
    role: 'Founder & Lead Technician',
    experience: '15+ years',
    specialties: ['Spring Systems', 'Door Installation', 'Emergency Repairs'],
    bio: 'Founded Garages by Sonny with a commitment to bringing premium garage door services to Utah families.',
    image: '/images/team-sonny.jpg' // Placeholder - you can replace with actual team photos
  },
  {
    name: 'Maria Rodriguez',
    role: 'Operations Manager',
    experience: '12+ years',
    specialties: ['Customer Service', 'Project Management', 'Quality Assurance'],
    bio: 'Ensures every customer receives exceptional service from initial contact through project completion.',
    image: '/images/team-maria.jpg' // Placeholder
  },
  {
    name: 'Jake Thompson',
    role: 'Senior Technician',
    experience: '8+ years',
    specialties: ['Smart Integration', 'Commercial Projects', 'Maintenance'],
    bio: 'Specializes in advanced garage door systems and smart home integration solutions.',
    image: '/images/team-jake.jpg' // Placeholder
  }
]

const values = [
  {
    icon: Shield,
    title: 'Integrity First',
    description: 'We believe in honest pricing, transparent communication, and delivering on our promises every time.'
  },
  {
    icon: Award,
    title: 'Craftsmanship Excellence',
    description: 'Every installation and repair is performed to the highest standards using premium materials and techniques.'
  },
  {
    icon: Users,
    title: 'Family Values',
    description: 'As a family-owned business, we treat every customer like part of our extended family.'
  },
  {
    icon: Clock,
    title: 'Reliable Service',
    description: 'We show up when we say we will and complete projects on time, every time.'
  }
]

const milestones = [
  {
    year: '2009',
    title: 'Company Founded',
    description: 'Sonny Rodriguez establishes Garages by Sonny with a single service truck and big dreams.'
  },
  {
    year: '2012',
    title: 'First 100 Customers',
    description: 'Reached our first major milestone through word-of-mouth referrals and exceptional service.'
  },
  {
    year: '2015',
    title: 'Commercial Division',
    description: 'Expanded services to include commercial garage door installations and maintenance.'
  },
  {
    year: '2018',
    title: 'Smart Integration',
    description: 'Became certified installers for leading smart garage door opener brands.'
  },
  {
    year: '2020',
    title: '24/7 Emergency Service',
    description: 'Launched round-the-clock emergency repair services for Utah customers.'
  },
  {
    year: '2024',
    title: '500+ Projects Completed',
    description: 'Celebrating over 500 successful garage door installations and thousands of repairs.'
  }
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape7.png"
        subtitle="About Us"
        title="Utah's Trusted Garage Door Experts"
        description="Family-owned, locally trusted, professionally delivered. Serving Utah communities with exceptional garage door services since 2009."
      />

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Our Story
                <br />
                <span className="font-light">Built on Trust</span>
              </h2>
              <div className="space-y-6 text-lg font-light text-secondary leading-relaxed">
                <p>
                  What started as one man's vision to provide honest, reliable garage door services 
                  has grown into Utah's most trusted garage door company. Founded in 2009 by Sonny Rodriguez, 
                  our company was built on the simple principle that every customer deserves exceptional service.
                </p>
                <p>
                  Over 15 years later, we've maintained that same commitment to excellence while expanding 
                  our services and expertise. From emergency repairs to luxury installations, we approach 
                  every project with the same attention to detail and dedication to quality.
                </p>
                <p>
                  Today, Garages by Sonny is proud to be Utah's premier garage door service provider, 
                  serving families and businesses throughout the Wasatch Front with unmatched expertise 
                  and genuine care.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                {/* Placeholder for company photo */}
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Home className="w-24 h-24 text-secondary/40" strokeWidth={1} />
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center">
                  <p className="text-3xl font-thin text-primary">15+</p>
                  <p className="text-xs font-light text-secondary uppercase tracking-wider">
                    Years of Excellence
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-thin mb-6">
              Our Values
              <br />
              <span className="font-light">What Drives Us</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-2xl mx-auto">
              These core principles guide everything we do, from how we interact with customers 
              to the quality of work we deliver.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6">
                  <value.icon className="w-8 h-8 text-primary" strokeWidth={1} />
                </div>
                <h3 className="text-xl font-light mb-4">{value.title}</h3>
                <p className="text-sm font-light text-secondary leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-thin mb-6">
              Meet Our Team
              <br />
              <span className="font-light">Experience You Can Trust</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-2xl mx-auto">
              Our skilled professionals bring decades of combined experience to every project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="aspect-square bg-muted rounded-lg mb-6 overflow-hidden">
                  {/* Placeholder for team member photos */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Users className="w-20 h-20 text-secondary/40" strokeWidth={1} />
                  </div>
                </div>
                <h3 className="text-xl font-light mb-2">{member.name}</h3>
                <p className="text-sm font-light text-primary uppercase tracking-wider mb-2">
                  {member.role}
                </p>
                <p className="text-sm font-light text-secondary mb-4">
                  {member.experience} Experience
                </p>
                <p className="text-sm font-light text-secondary leading-relaxed mb-4">
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-muted text-xs font-light rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-thin mb-6">
              Our Journey
              <br />
              <span className="font-light">15 Years of Growth</span>
            </h2>
            <p className="text-lg font-light text-secondary max-w-2xl mx-auto">
              From humble beginnings to Utah's premier garage door service provider.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-border"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white p-6 rounded-lg">
                        <div className="text-2xl font-thin text-primary mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-lg font-light mb-3">{milestone.title}</h3>
                        <p className="text-sm font-light text-secondary">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <div className="relative flex items-center justify-center">
                      <div className="w-4 h-4 bg-primary rounded-full border-4 border-white z-10"></div>
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Stats */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-thin mb-8">
                Certified &
                <br />
                <span className="font-light">Qualified Professionals</span>
              </h2>
              <p className="text-lg font-light text-secondary mb-8 leading-relaxed">
                Our technicians maintain certifications from leading garage door manufacturers 
                and participate in ongoing training to stay current with the latest technologies 
                and best practices.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-light text-secondary uppercase tracking-wider mb-2">
                    Licensed & Insured
                  </p>
                  <p className="text-sm font-light">
                    Fully licensed contractor with comprehensive liability and workers' compensation insurance.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-light text-secondary uppercase tracking-wider mb-2">
                    Manufacturer Certified
                  </p>
                  <p className="text-sm font-light">
                    Authorized dealer and installer for major garage door and opener brands.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="text-4xl font-thin text-primary mb-2">500+</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Projects Completed
                </p>
              </div>
              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="text-4xl font-thin text-primary mb-2">98%</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Customer Satisfaction
                </p>
              </div>
              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="text-4xl font-thin text-primary mb-2">24/7</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Emergency Service
                </p>
              </div>
              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="text-4xl font-thin text-primary mb-2">15+</div>
                <p className="text-xs font-light text-secondary uppercase tracking-wider">
                  Years Experience
                </p>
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
              Experience the Difference
            </h3>
            <p className="text-lg font-light text-white/80 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who have trusted us with their garage door needs. 
              Let us show you why we're Utah's premier choice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                GET STARTED TODAY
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
