'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Clock, Shield, Wrench, Home, Settings, RefreshCw } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

const services = [
  {
    icon: Wrench,
    title: 'Spring Repair',
    subtitle: 'Expert Diagnosis & Replacement',
    description: 'Professional spring replacement using premium materials. Our technicians diagnose issues precisely and provide lasting solutions.',
    features: [
      'Torsion & extension springs',
      'Same-day emergency service',
      'Comprehensive safety inspection',
      'Extended warranty options'
    ],
    price: 'From $150',
    duration: '2 hours',
    slug: 'spring-repair'
  },
  {
    icon: Home,
    title: 'Door Installation',
    subtitle: 'Premium Selection & Installation',
    description: 'Complete garage door installation with meticulous attention to detail. Choose from our curated selection of premium doors.',
    features: [
      'Custom sizing available',
      'Energy-efficient models',
      'Professional installation',
      'Old door removal included'
    ],
    price: 'From $800',
    duration: '4 hours',
    slug: 'installation'
  },
  {
    icon: Settings,
    title: 'Opener Services',
    subtitle: 'Repair & Smart Integration',
    description: 'Expert service for all opener brands with smart home integration capabilities. Quiet, efficient, and reliable operation.',
    features: [
      'All major brands serviced',
      'WiFi & smartphone setup',
      'Safety sensor alignment',
      'Remote programming'
    ],
    price: 'From $200',
    duration: '1.5 hours',
    slug: 'opener-repair'
  },
  {
    icon: RefreshCw,
    title: 'Comprehensive Maintenance',
    subtitle: 'Preventive Care & Repairs',
    description: 'Thorough maintenance services to ensure optimal performance and extend the life of your garage door system.',
    features: [
      'Track realignment',
      'Cable replacement',
      'Hardware inspection',
      'Lubrication service'
    ],
    price: 'From $99',
    duration: '1 hour',
    slug: 'repair'
  }
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null)

  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape2.png"
        subtitle="Professional Excellence"
        title="Our Service Portfolio"
        description="From emergency repairs to complete installations, we deliver exceptional service with uncompromising attention to detail."
      />

      {/* Services Grid */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className={`bg-white p-12 border transition-all duration-500 cursor-pointer ${
                  selectedService === index ? 'border-primary' : 'border-transparent'
                }`}
                onClick={() => setSelectedService(selectedService === index ? null : index)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <service.icon className="mb-6 text-secondary" size={32} strokeWidth={1} />
                    <h2 className="text-2xl font-light mb-2">{service.title}</h2>
                    <p className="text-sm font-light text-secondary uppercase tracking-wider">
                      {service.subtitle}
                    </p>
                  </div>
                  <ArrowRight 
                    className={`text-secondary transition-all duration-500 ${
                      selectedService === index ? 'rotate-90' : ''
                    }`} 
                    size={20} 
                    strokeWidth={1} 
                  />
                </div>

                {/* Description */}
                <p className="text-secondary font-light leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Expandable Content */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  selectedService === index ? 'max-h-96' : 'max-h-0'
                }`}>
                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="text-sm font-light uppercase tracking-wider mb-4">Features</h3>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm font-light text-secondary">
                          <span className="w-4 h-[1px] bg-secondary/30 mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                    <div>
                      <p className="text-xs font-light text-secondary uppercase tracking-wider mb-1">
                        Starting Price
                      </p>
                      <p className="text-lg font-light">{service.price}</p>
                    </div>
                    <div>
                      <p className="text-xs font-light text-secondary uppercase tracking-wider mb-1">
                        Duration
                      </p>
                      <p className="text-lg font-light">{service.duration}</p>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center mt-8 text-sm font-light tracking-wider text-primary hover:text-secondary transition-colors duration-300"
                  >
                    LEARN MORE
                    <ArrowRight className="ml-2 w-4 h-4" strokeWidth={1} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-thin mb-8">
                  Why Discerning
                  <br />
                  <span className="font-light">Homeowners Choose Us</span>
                </h2>
                <p className="text-lg font-light text-secondary leading-relaxed">
                  Our commitment to excellence extends beyond technical expertise. 
                  We understand that your home deserves the finest care and attention to detail.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <Clock className="mx-auto mb-4 text-secondary" size={32} strokeWidth={1} />
                  <p className="text-3xl font-thin mb-2">24/7</p>
                  <p className="text-xs font-light text-secondary uppercase tracking-wider">
                    Emergency Service
                  </p>
                </div>
                <div className="text-center">
                  <Shield className="mx-auto mb-4 text-secondary" size={32} strokeWidth={1} />
                  <p className="text-3xl font-thin mb-2">100%</p>
                  <p className="text-xs font-light text-secondary uppercase tracking-wider">
                    Satisfaction Guarantee
                  </p>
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
              Ready to Experience Excellence?
            </h3>
            <p className="text-lg font-light text-white/80 mb-8">
              Schedule your consultation today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                SCHEDULE SERVICE
              </Link>
              <a 
                href="tel:8017035047"
                className="inline-flex items-center justify-center px-8 py-4 border border-white text-white text-sm font-light tracking-wider hover:bg-white hover:text-primary transition-all duration-500"
              >
                CALL NOW
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
