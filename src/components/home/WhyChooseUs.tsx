'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    content: "The level of professionalism and attention to detail exceeded our expectations. They transformed our garage door into a seamless part of our home's aesthetic.",
    author: "Michael Chen",
    role: "Homeowner, Salt Lake City",
    rating: 5
  },
  {
    content: "Responsive, reliable, and remarkably skilled. They diagnosed and resolved our issue within hours, saving us from a major inconvenience.",
    author: "Sarah Williams",
    role: "Property Manager, Provo",
    rating: 5
  },
  {
    content: "Outstanding craftsmanship and service. The team's expertise and commitment to excellence is evident in every interaction.",
    author: "David Thompson",
    role: "Architect, Park City",
    rating: 5
  },
  {
    content: "They don't just fix garage doors; they provide peace of mind. Professional, punctual, and incredibly knowledgeable.",
    author: "Jennifer Martinez",
    role: "Business Owner, South Jordan",
    rating: 5
  }
]

const WhyChooseUs = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section className="py-32 bg-muted">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
              Client Testimonials
            </p>
            <h2 className="text-5xl lg:text-6xl font-thin">
              Trusted by
              <br />
              <span className="font-light">Discerning Clients</span>
            </h2>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative">
            <div className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              {/* Quote Icon */}
              <div className="flex justify-center mb-12">
                <Quote className="text-secondary/20" size={48} strokeWidth={1} />
              </div>

              {/* Testimonial Content */}
              <div className="text-center max-w-4xl mx-auto mb-12">
                <p className="text-2xl lg:text-3xl font-light leading-relaxed mb-8 min-h-[120px]">
                  "{testimonials[currentIndex].content}"
                </p>
                
                {/* Author */}
                <div>
                  <p className="text-lg font-light mb-1">{testimonials[currentIndex].author}</p>
                  <p className="text-sm font-light text-secondary">{testimonials[currentIndex].role}</p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center space-x-12">
                <button
                  onClick={handlePrevious}
                  className="p-2 text-secondary hover:text-primary transition-colors duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} strokeWidth={1} />
                </button>

                {/* Dots */}
                <div className="flex space-x-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-[1px] transition-all duration-500 ${
                        index === currentIndex 
                          ? 'w-12 bg-primary' 
                          : 'w-6 bg-secondary/30 hover:bg-secondary/50'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="p-2 text-secondary hover:text-primary transition-colors duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} strokeWidth={1} />
                </button>
              </div>
            </div>
          </div>

          {/* Stats - Minimal Design */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-32 pt-16 border-t border-border">
            <div className="text-center">
              <p className="text-4xl font-thin mb-2">500+</p>
              <p className="text-xs font-light tracking-wider text-secondary uppercase">Projects Completed</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-thin mb-2">15+</p>
              <p className="text-xs font-light tracking-wider text-secondary uppercase">Years Excellence</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-thin mb-2">24/7</p>
              <p className="text-xs font-light tracking-wider text-secondary uppercase">Service Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs