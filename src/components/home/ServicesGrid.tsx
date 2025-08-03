'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    id: '01',
    title: 'Emergency Repair',
    description: 'Immediate response for urgent situations. Available 24/7.',
    availability: '24/7',
    response: '< 2 hours'
  },
  {
    id: '02',
    title: 'Spring Replacement',
    description: 'Professional spring replacement with extended warranties.',
    availability: 'Same day',
    response: '2-4 hours'
  },
  {
    id: '03',
    title: 'New Installation',
    description: 'Premium garage doors tailored to your home\'s architecture.',
    availability: 'By appointment',
    response: '1-2 days'
  },
  {
    id: '04',
    title: 'Opener Services',
    description: 'Smart home integration and quiet operation systems.',
    availability: 'Next day',
    response: '24 hours'
  },
  {
    id: '05',
    title: 'Preventive Care',
    description: 'Annual maintenance to prevent costly repairs.',
    availability: 'Scheduled',
    response: 'Flexible'
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-32 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
            Quick Access
          </p>
          <h2 className="text-5xl lg:text-6xl font-thin leading-tight">
            Service
            <br />
            <span className="font-light">Overview</span>
          </h2>
        </div>

        {/* Services Grid - Minimal Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="group bg-white p-8 lg:p-10 hover:bg-muted transition-all duration-500"
            >
              {/* Service Number */}
              <div className="text-5xl font-thin text-secondary/20 mb-6">
                {service.id}
              </div>

              {/* Content */}
              <h3 className="text-xl font-light mb-3 group-hover:translate-x-1 transition-transform duration-300">
                {service.title}
              </h3>
              <p className="text-sm font-light text-secondary leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Meta Info */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-light">
                  <span className="text-secondary">Availability</span>
                  <span>{service.availability}</span>
                </div>
                <div className="flex justify-between text-xs font-light">
                  <span className="text-secondary">Response</span>
                  <span>{service.response}</span>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-end">
                <ArrowRight 
                  className="text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" 
                  size={16} 
                  strokeWidth={1} 
                />
              </div>
            </Link>
          ))}

          {/* Contact Card */}
          <div className="bg-primary text-white p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-light mb-3">
                Need Immediate
                <br />
                Assistance?
              </h3>
              <p className="text-sm font-light text-white/80 mb-6">
                Our emergency team is standing by 24/7 to help.
              </p>
            </div>
            <div>
              <a
                href="tel:8017035047"
                className="inline-flex items-center text-sm font-light tracking-wider hover:translate-x-1 transition-transform duration-300"
              >
                CALL NOW
                <ArrowRight className="ml-2 w-4 h-4" strokeWidth={1} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}