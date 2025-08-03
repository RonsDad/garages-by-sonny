'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Info } from 'lucide-react'
import Header from '@/components/layout/Header'

// SEO-optimized garage door style data with actual information
const garageStyles = [
  {
    id: 1,
    name: 'Shaker-Flat XL',
    category: 'Contemporary Collection',
    description: 'Minimalist elegance with clean horizontal lines. The extended panel design creates a sophisticated modern aesthetic perfect for contemporary homes.',
    details: {
      materials: ['Steel', 'Aluminum', 'Composite'],
      insulation: 'Polyurethane foam core with R-value up to 20.4',
      colors: ['Ice White', 'Charcoal', 'Dark Sand', 'Chocolate Walnut', 'Black Ice'],
      windows: 'Optional frosted, clear, or tinted glass inserts',
      hardware: 'Brushed nickel or matte black handles available'
    },
    image: 'https://affordablegaragedoorfix.com/wp-content/uploads/2023/04/Standard_ShakerFlatXL_9x8_DarkSand_ClearWindows.jpeg',
    features: ['Hurricane resistant options', 'Smart home compatible', 'Limited lifetime warranty'],
    price: 'From $2,850'
  },
  {
    id: 2,
    name: 'Modern Glass Panel',
    category: 'Avante Collection',
    description: 'Full-view aluminum and glass doors that blur the lines between indoor and outdoor living. Perfect for modern homes seeking maximum natural light.',
    details: {
      materials: ['Anodized aluminum frame', 'Tempered glass panels'],
      insulation: 'Optional insulated glass with Low-E coating',
      colors: ['Clear anodized', 'Bronze', 'Black', 'White'],
      windows: 'Clear, frosted, tinted, or mirrored glass options',
      hardware: 'Contemporary handles with smart lock compatibility'
    },
    image: 'https://affordablegaragedoorfix.com/wp-content/uploads/2023/04/Shaker-FlatXL_16x8_DesertSand_4verticalLiteOrionWindows.jpeg',
    features: ['UV protection coating', 'Sound dampening glass', 'Custom sizing available'],
    price: 'From $4,200'
  },
  {
    id: 3,
    name: 'Carriage House Elite',
    category: 'Heritage Collection',
    description: 'Timeless carriage house styling with modern performance. Combines traditional aesthetics with cutting-edge insulation and durability.',
    details: {
      materials: ['Steel with wood-grain texture', 'Composite overlay'],
      insulation: 'Triple-layer construction with thermal breaks',
      colors: ['Natural Oak', 'Dark Walnut', 'Mahogany', 'White Oak'],
      windows: 'Decorative hardware and window inserts',
      hardware: 'Forged iron handles and hinges'
    },
    image: 'https://affordablegaragedoorfix.com/wp-content/uploads/2023/04/Shaker-CS-Long_9x8_DarkWalnut_Stockton.jpeg',
    features: ['WindCode® reinforcement available', 'Maintenance-free finish', 'Energy Star certified'],
    price: 'From $3,400'
  },
  {
    id: 4,
    name: 'Ultra-Modern Plank',
    category: 'Architectural Series',
    description: 'Bold horizontal plank design for ultra-contemporary homes. Features seamless panel transitions and hidden hardware for a clean aesthetic.',
    details: {
      materials: ['Powder-coated aluminum', 'Composite panels'],
      insulation: 'High-density polyurethane with thermal barrier',
      colors: ['Matte Black', 'Gunmetal', 'Arctic White', 'Bronze'],
      windows: 'Narrow horizontal windows available',
      hardware: 'Integrated handles with biometric locks'
    },
    image: 'https://affordablegaragedoorfix.com/wp-content/uploads/2023/04/Shaker-FlatXL_12x7_Charcoal_WindowsStocktonInserts.jpeg',
    features: ['Silent operation system', 'App-controlled access', 'Solar panel ready'],
    price: 'From $5,100'
  },
  {
    id: 5,
    name: 'Traditional Raised Panel',
    category: 'Classic Collection',
    description: 'Timeless raised panel design that complements traditional architecture. Enhanced with modern insulation and smart technology.',
    details: {
      materials: ['Heavy-gauge steel', 'Vinyl backing'],
      insulation: 'Polystyrene or polyurethane options',
      colors: ['Almond', 'Sandstone', 'White', 'Gray', 'Brown'],
      windows: 'Optional decorative windows',
      hardware: 'Traditional handles in multiple finishes'
    },
    image: 'https://affordablegaragedoorfix.com/wp-content/uploads/2023/04/Shaker-CS-Short-1_9x7_White.jpeg',
    features: ['Budget-friendly option', 'Quick installation', '25-year paint warranty'],
    price: 'From $1,950'
  }
]

export default function GarageDoorStyles() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [selectedDetail, setSelectedDetail] = useState<string | null>(null)

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % garageStyles.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isAutoPlaying])

  const navigate = (direction: 'prev' | 'next') => {
    setIsAutoPlaying(false)
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev - 1 + garageStyles.length) % garageStyles.length)
    } else {
      setCurrentIndex((prev) => (prev + 1) % garageStyles.length)
    }
  }

  const currentStyle = garageStyles[currentIndex]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Header />

      {/* 3D Carousel Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />
        
        {/* 3D Carousel Container */}
        <div className="relative w-full max-w-7xl mx-auto px-8 perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ rotateY: 45, opacity: 0, scale: 0.8 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              exit={{ rotateY: -45, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="relative"
            >
              {/* Main Image Container */}
              <div className="relative aspect-[16/10] max-w-5xl mx-auto rounded-lg overflow-hidden group">
                <Image
                  src={currentStyle.image}
                  alt={currentStyle.name}
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Premium overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                
                {/* Style number indicator */}
                <div className="absolute top-8 left-8 text-8xl font-thin text-white/20">
                  {String(currentIndex + 1).padStart(2, '0')}
                </div>
                
                {/* Hover effect */}
                <motion.div 
                  className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.02 }}
                />
              </div>

              {/* Style Information */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 text-center"
              >
                <p className="text-sm tracking-[0.3em] text-white/40 mb-2">{currentStyle.category.toUpperCase()}</p>
                <h2 className="text-6xl font-thin tracking-tight mb-4">{currentStyle.name}</h2>
                <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
                  {currentStyle.description}
                </p>
                
                {/* Price indicator */}
                <div className="mt-8">
                  <p className="text-sm tracking-widest text-white/40">STARTING AT</p>
                  <p className="text-3xl font-light mt-1">{currentStyle.price}</p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between pointer-events-none">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('prev')}
              className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center pointer-events-auto hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('next')}
              className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center pointer-events-auto hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Carousel indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {garageStyles.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlaying(false)
                }}
                className={`h-1 transition-all duration-500 ${
                  index === currentIndex ? 'w-12 bg-white' : 'w-1 bg-white/30'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Information Section */}
      <section className="py-24 px-8 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {/* Materials */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/50 p-8 rounded-lg backdrop-blur-sm border border-white/10"
            >
              <h3 className="text-sm tracking-[0.2em] text-white/60 mb-4">MATERIALS</h3>
              <ul className="space-y-2">
                {currentStyle.details.materials.map((material, i) => (
                  <li key={i} className="text-white/80">{material}</li>
                ))}
              </ul>
            </motion.div>

            {/* Colors */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/50 p-8 rounded-lg backdrop-blur-sm border border-white/10"
            >
              <h3 className="text-sm tracking-[0.2em] text-white/60 mb-4">COLOR OPTIONS</h3>
              <div className="grid grid-cols-2 gap-2">
                {currentStyle.details.colors.slice(0, 4).map((color, i) => (
                  <span key={i} className="text-sm text-white/80">{color}</span>
                ))}
              </div>
              {currentStyle.details.colors.length > 4 && (
                <p className="text-xs text-white/40 mt-2">+{currentStyle.details.colors.length - 4} more</p>
              )}
            </motion.div>

            {/* Features */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/50 p-8 rounded-lg backdrop-blur-sm border border-white/10"
            >
              <h3 className="text-sm tracking-[0.2em] text-white/60 mb-4">KEY FEATURES</h3>
              <ul className="space-y-2">
                {currentStyle.features.map((feature, i) => (
                  <li key={i} className="text-sm text-white/80 flex items-start">
                    <span className="w-1 h-1 bg-white/60 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Technical Specs */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-black/50 p-8 rounded-lg backdrop-blur-sm border border-white/10"
            >
              <h3 className="text-sm tracking-[0.2em] text-white/60 mb-4">SPECIFICATIONS</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-white/40">INSULATION</p>
                  <p className="text-sm text-white/80">{currentStyle.details.insulation}</p>
                </div>
                <div>
                  <p className="text-xs text-white/40">HARDWARE</p>
                  <p className="text-sm text-white/80">{currentStyle.details.hardware}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-8 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-thin mb-6">Elevate Your Home's Aesthetic</h2>
            <p className="text-xl text-white/60 mb-12">
              Schedule a consultation with our design experts to find the perfect garage door for your architectural style.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-white text-black font-light tracking-wider hover:bg-white/90 transition-colors"
            >
              SCHEDULE CONSULTATION
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}