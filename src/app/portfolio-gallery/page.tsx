'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, MapPin, Calendar, Home } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import Header from '@/components/layout/Header'

// Portfolio data with actual project information
const portfolioProjects = [
  {
    id: 1,
    title: 'Modern Estate',
    location: 'Salt Lake City, UT',
    date: 'December 2024',
    style: 'Contemporary Glass Panel',
    description: 'Full-view aluminum and glass garage doors transformed this modern estate, creating seamless indoor-outdoor living spaces.',
    details: {
      size: '18\' x 10\' Triple Bay',
      material: 'Anodized aluminum with frosted glass',
      color: 'Matte Black frame',
      features: ['Smart home integration', 'UV protection', 'Sound dampening'],
      duration: '3 days'
    },
    images: [
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/117644874_628953694705956_6553472046535350789_n-1.jpeg',
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/103580554_584768355791157_3224658802235671442_n.jpeg'
    ],
    testimonial: {
      text: 'The transformation exceeded our expectations. Our garage is now a stunning architectural feature.',
      author: 'Sarah Mitchell',
      role: 'Homeowner'
    }
  },
  {
    id: 2,
    title: 'Heritage Restoration',
    location: 'Provo, UT',
    date: 'November 2024',
    style: 'Carriage House Elite',
    description: 'Restored a historic home with custom carriage house doors that honor the original architecture while providing modern functionality.',
    details: {
      size: '16\' x 8\' Double Bay',
      material: 'Steel with wood-grain overlay',
      color: 'Dark Walnut stain',
      features: ['WindCode® reinforcement', 'Insulated core', 'Decorative hardware'],
      duration: '2 days'
    },
    images: [
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/89972147_524614901806503_2511590153353428992_n-1024x662.jpeg',
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/83167380_481035789497748_3849880492245516288_n-1.jpeg'
    ],
    testimonial: {
      text: 'They perfectly matched our home\'s historic character while upgrading to modern standards.',
      author: 'Robert Chen',
      role: 'Property Developer'
    }
  },
  {
    id: 3,
    title: 'Luxury Mountain Retreat',
    location: 'Park City, UT',
    date: 'October 2024',
    style: 'Ultra-Modern Plank',
    description: 'Created a bold statement with horizontal plank doors featuring hidden hardware and integrated lighting for this mountain estate.',
    details: {
      size: '20\' x 12\' Custom',
      material: 'Powder-coated aluminum',
      color: 'Gunmetal with bronze accents',
      features: ['Heated threshold', 'Biometric access', 'LED accent lighting'],
      duration: '5 days'
    },
    images: [
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/96748201_564604614474198_5276077898174824448_n.jpeg',
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/118324921_639225327012126_3536696521882926476_n-1024x1024.jpeg'
    ],
    testimonial: {
      text: 'The attention to detail and premium finish quality is outstanding. A true work of art.',
      author: 'Alexandra Foster',
      role: 'Architect'
    }
  },
  {
    id: 4,
    title: 'Contemporary Suburban Upgrade',
    location: 'Sandy, UT',
    date: 'September 2024',
    style: 'Shaker-Flat XL',
    description: 'Modernized a traditional suburban home with sleek Shaker-style doors featuring custom window configurations.',
    details: {
      size: '16\' x 7\' Double Bay',
      material: 'Insulated steel panels',
      color: 'Charcoal with clear windows',
      features: ['Quiet operation', 'Energy efficient', 'Smartphone control'],
      duration: '1 day'
    },
    images: [
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/62439132_313006942967301_8898124093493084160_n-1024x698.jpeg',
      'https://affordablegaragedoorfix.com/wp-content/uploads/2022/10/53121638_265153894419273_7477905763076145152_n-768x1024.jpeg'
    ],
    testimonial: {
      text: 'Professional installation and the doors look absolutely stunning. Worth every penny.',
      author: 'Michael Thompson',
      role: 'Homeowner'
    }
  }
]

export default function PortfolioGallery() {
  const [activeProject, setActiveProject] = useState(0)
  const [isDetailView, setIsDetailView] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  const project = portfolioProjects[activeProject]

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDetailView) {
        setActiveImageIndex((prev) => (prev + 1) % project.images.length)
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [isDetailView, project.images.length])

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden" ref={containerRef}>
      <Header />

      <PageHeader
        backgroundImage="/images/Scenary.png"
        subtitle="Portfolio Gallery"
        title="Exceptional Transformations"
        description="Discover how we've elevated homes across Utah with premium garage door installations"
        className="text-center h-screen flex items-center justify-center pt-20"
      />

      {/* 3D Carousel Gallery */}
      <section className="py-24 px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Project Selector */}
          <div className="flex justify-center gap-2 mb-16">
            {portfolioProjects.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setActiveProject(index)
                  setActiveImageIndex(0)
                }}
                className={`px-6 py-2 text-xs tracking-[0.2em] transition-all ${
                  index === activeProject
                    ? 'bg-black text-white'
                    : 'bg-transparent text-black/40 hover:text-black/80'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {String(index + 1).padStart(2, '0')}
              </motion.button>
            ))}
          </div>

          {/* 3D Card Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject}
              initial={{ rotateX: -30, opacity: 0, z: -200 }}
              animate={{ rotateX: 0, opacity: 1, z: 0 }}
              exit={{ rotateX: 30, opacity: 0, z: -200 }}
              transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="relative"
              style={{ perspective: '1000px' }}
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Image Section */}
                <motion.div
                  className="relative aspect-[4/3] overflow-hidden bg-gray-100 group cursor-pointer"
                  onClick={() => setIsDetailView(true)}
                  whileHover={{ scale: 1.02 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImageIndex}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={project.images[activeImageIndex]}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="w-8 h-8" />
                    </motion.div>
                  </div>

                  {/* Image indicators */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {project.images.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveImageIndex(idx)
                        }}
                        aria-label={`View image ${idx + 1} of ${project.images.length}`}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === activeImageIndex ? 'w-8 bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Content Section */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {/* Project metadata */}
                  <div className="flex gap-6 text-xs tracking-[0.2em] text-black/40 mb-6">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {project.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Home className="w-3 h-3" />
                      {project.style}
                    </span>
                  </div>

                  <h2 className="text-5xl font-thin mb-6">{project.title}</h2>
                  <p className="text-lg text-black/60 leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {/* Project details grid */}
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <p className="text-xs tracking-[0.2em] text-black/40 mb-2">SPECIFICATIONS</p>
                      <p className="text-sm">{project.details.size}</p>
                      <p className="text-sm text-black/60">{project.details.material}</p>
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.2em] text-black/40 mb-2">INSTALLATION TIME</p>
                      <p className="text-sm">{project.details.duration}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <p className="text-xs tracking-[0.2em] text-black/40 mb-3">KEY FEATURES</p>
                    <div className="flex flex-wrap gap-2">
                      {project.details.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-black/5 text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="border-t border-black/10 pt-6"
                  >
                    <p className="text-lg italic text-black/70 mb-3">
                      "{project.testimonial.text}"
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-black/10 rounded-full" />
                      <div>
                        <p className="text-sm font-medium">{project.testimonial.author}</p>
                        <p className="text-xs text-black/40">{project.testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-8 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '15+', label: 'Years Experience' },
              { number: '98%', label: 'Customer Satisfaction' },
              { number: '24hr', label: 'Emergency Service' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-5xl font-thin mb-2">{stat.number}</p>
                <p className="text-xs tracking-[0.2em] text-white/60">{stat.label.toUpperCase()}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-thin mb-6">Ready to Transform Your Home?</h2>
            <p className="text-xl text-black/60 mb-12">
              Join our portfolio of exceptional installations. Schedule your consultation today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-black text-white font-light tracking-wider hover:bg-black/90 transition-colors"
            >
              START YOUR PROJECT
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Detail View Modal */}
      <AnimatePresence>
        {isDetailView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-8"
            onClick={() => setIsDetailView(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-6xl w-full aspect-[16/10] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={project.images[activeImageIndex]}
                alt={project.title}
                fill
                className="object-contain"
              />
              <button
                onClick={() => setIsDetailView(false)}
                className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Close detail view"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
