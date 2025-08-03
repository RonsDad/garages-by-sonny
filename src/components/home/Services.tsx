'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Play, Pause } from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Spring Repair',
    description: 'Professional diagnosis and replacement of garage door springs with premium materials and craftsmanship.',
    features: ['Same-day service', 'Premium materials', '5-year warranty'],
    href: '/services/spring-repair',
    videoPlaceholder: '/api/placeholder/800/450',
    videoPoster: 'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/117644874_628953694705956_6553472046535350789_n-1.jpeg'
  },
  {
    number: '02',
    title: 'Garage Door Installation',
    description: 'Complete installation of premium garage doors, tailored to complement your home\'s architecture.',
    features: ['Custom designs', 'Energy efficient', 'Professional installation'],
    href: '/services/installation',
    videoPlaceholder: '/api/placeholder/800/450',
    videoPoster: 'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/103580554_584768355791157_3224658802235671442_n.jpeg'
  },
  {
    number: '03',
    title: 'Opener Services',
    description: 'Expert repair and installation of garage door openers with smart home integration capabilities.',
    features: ['All brands', 'Smart integration', 'Quiet operation'],
    href: '/services/opener-repair',
    videoPlaceholder: '/api/placeholder/800/450',
    videoPoster: 'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/89972147_524614901806503_2511590153353428992_n-1024x662.jpeg'
  },
  {
    number: '04',
    title: 'Garage Door Repair',
    description: 'Comprehensive repair services to ensure optimal performance and longevity of your garage door system.',
    features: ['24/7 Emergency', 'All brands serviced', 'Preventive care'],
    href: '/services/repair',
    videoPlaceholder: '/api/placeholder/800/450',
    videoPoster: 'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/83167380_481035789497748_3849880492245516288_n-1.jpeg'
  }
]

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [playingVideos, setPlayingVideos] = useState<number[]>([])
  
  const toggleVideo = (index: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setPlayingVideos(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        {/* Section Header - Improved Typography */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <p className="text-sm font-medium tracking-[0.2em] text-secondary uppercase mb-6">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-thin leading-tight mb-6">
            Premium Service Solutions
          </h2>
          <p className="text-lg md:text-xl font-light text-secondary max-w-2xl mx-auto">
            Experience excellence with our comprehensive range of garage door services, 
            backed by years of expertise and cutting-edge technology.
          </p>
        </div>

        {/* Services Grid with Video Placeholders */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={service.number}
              className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Video Placeholder */}
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                {/* Poster Image */}
                <img
                  src={service.videoPoster}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Play/Pause Button */}
                <button
                  onClick={(e) => toggleVideo(index, e)}
                  className="absolute inset-0 flex items-center justify-center group/play"
                  aria-label={playingVideos.includes(index) ? 'Pause video' : 'Play video'}
                >
                  <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl transform transition-all duration-300 group-hover/play:scale-110">
                    {playingVideos.includes(index) ? (
                      <Pause className="w-8 h-8 text-black ml-0" strokeWidth={1.5} />
                    ) : (
                      <Play className="w-8 h-8 text-black ml-1" strokeWidth={1.5} />
                    )}
                  </div>
                </button>
                
                {/* Service Number */}
                <div className="absolute top-4 left-4">
                  <span className="text-5xl font-thin text-white/80">
                    {service.number}
                  </span>
                </div>
                
                {/* Video Coming Soon Badge */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                  <span className="text-xs font-light text-white tracking-wider">
                    VIDEO COMING SOON
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10">
                <h3 className="text-2xl lg:text-3xl font-light mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-base font-light text-secondary leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li 
                      key={idx} 
                      className="text-sm font-light text-secondary flex items-center"
                      style={{
                        transform: hoveredIndex === index ? 'translateX(8px)' : 'translateX(0)',
                        transition: `all 0.5s ease ${idx * 0.1}s`
                      }}
                    >
                      <span className="w-2 h-2 bg-primary/30 rounded-full mr-3 group-hover:bg-primary transition-colors duration-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* CTA Link */}
                <Link 
                  href={service.href}
                  className="inline-flex items-center text-sm font-medium tracking-wider text-primary hover:text-secondary transition-colors duration-300 group/link"
                >
                  LEARN MORE
                  <ArrowRight 
                    className="ml-2 w-4 h-4 transform transition-transform duration-300 group-hover/link:translate-x-1" 
                    strokeWidth={1.5} 
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-24 text-center">
          <Link 
            href="/services" 
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-light tracking-wider hover:bg-secondary transition-all duration-300 group"
          >
            VIEW ALL SERVICES
            <ArrowRight className="ml-3 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services