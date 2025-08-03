'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ChevronDown } from 'lucide-react'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center bg-primary overflow-hidden">
      {/* Image Background - Dark Treatment */}
      <div className="absolute inset-0 lg:left-1/2">
        <div className="relative w-full h-full">
          <Image
            src="/images/Scenary.png"
            alt="Premium garage door"
            fill
            className={`object-cover transition-opacity duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            priority
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/30 lg:from-primary/95 lg:via-primary/70 lg:to-transparent" />
          {/* Additional dark overlay for consistency */}
          <div className="absolute inset-0 bg-primary/40" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-32">
          <div className="max-w-xl">
            {/* Badge */}
            <div className={`inline-block mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <p className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">
                Est. 2009 • Utah
              </p>
            </div>

            {/* Main Heading */}
            <h1 className={`text-5xl lg:text-7xl font-thin leading-none mb-8 text-white transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              Premium Garage
              <br />
              <span className="font-light">Door Service</span>
            </h1>
            
            {/* Subtitle */}
            <p className={`text-lg lg:text-xl font-light text-white/80 max-w-lg mb-12 leading-relaxed transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              Exceptional craftsmanship and service for discerning homeowners
              throughout Salt Lake City and the Wasatch Front.
            </p>

            {/* CTAs */}
            <div className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <Link 
                href="/contact" 
                className="group inline-flex items-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                BEGIN YOUR PROJECT
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1} />
              </Link>
              
              <Link 
                href="/services"
                className="inline-flex items-center px-8 py-4 border border-white text-white text-sm font-light tracking-wider hover:bg-white hover:text-primary transition-all duration-500"
              >
                VIEW SERVICES
              </Link>
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-white/20 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div>
                <p className="text-3xl font-thin mb-2 text-white">15+</p>
                <p className="text-xs font-light tracking-wider text-white/60 uppercase">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-thin mb-2 text-white">24/7</p>
                <p className="text-xs font-light tracking-wider text-white/60 uppercase">Availability</p>
              </div>
              <div>
                <p className="text-3xl font-thin mb-2 text-white">5.0</p>
                <p className="text-xs font-light tracking-wider text-white/60 uppercase">Star Rating</p>
              </div>
            </div>
          </div>

          {/* Right side space for image on large screens */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center">
          <div className="w-[1px] h-16 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/3 bg-white animate-[scrollIndicator_2s_ease-in-out_infinite]" />
          </div>
          <ChevronDown className="mt-2 text-white/50" size={16} strokeWidth={1} />
        </div>
      </div>

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes scrollIndicator {
          0% {
            transform: translateY(-100%);
          }
          50% {
            transform: translateY(200%);
          }
          100% {
            transform: translateY(200%);
          }
        }
      `}</style>
    </section>
  )
}

export default Hero