'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, ArrowUpRight } from 'lucide-react'

const serviceAreas = [
  { name: 'Salt Lake City', featured: true, distance: '0mi', response: '15min' },
  { name: 'Provo', featured: true, distance: '45mi', response: '30min' },
  { name: 'South Jordan', featured: true, distance: '20mi', response: '20min' },
  { name: 'West Jordan', featured: true, distance: '18mi', response: '20min' },
  { name: 'Sandy', distance: '15mi', response: '20min' },
  { name: 'Draper', distance: '22mi', response: '25min' },
  { name: 'Lehi', distance: '30mi', response: '25min' },
  { name: 'Orem', distance: '43mi', response: '30min' },
  { name: 'American Fork', distance: '35mi', response: '25min' },
  { name: 'Murray', distance: '10mi', response: '15min' },
  { name: 'Riverton', distance: '25mi', response: '25min' },
  { name: 'Taylorsville', distance: '12mi', response: '20min' },
  { name: 'West Valley City', distance: '8mi', response: '15min' },
  { name: 'South Salt Lake', distance: '5mi', response: '15min' },
  { name: 'Springville', distance: '50mi', response: '35min' },
  { name: 'Spanish Fork', distance: '55mi', response: '35min' },
  { name: 'Saratoga Springs', distance: '38mi', response: '30min' },
  { name: 'Eagle Mountain', distance: '40mi', response: '30min' },
  { name: 'Herriman', distance: '28mi', response: '25min' },
  { name: 'Bluffdale', distance: '26mi', response: '25min' },
  { name: 'Cottonwood Heights', distance: '15mi', response: '20min' },
  { name: 'Holladay', distance: '12mi', response: '20min' },
  { name: 'Millcreek', distance: '8mi', response: '15min' },
  { name: 'Bountiful', distance: '10mi', response: '20min' },
  { name: 'Lindon', distance: '40mi', response: '30min' },
  { name: 'Kearns', distance: '14mi', response: '20min' },
]

const ServiceAreas = () => {
  return (
    <section className="py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl lg:text-7xl font-thin text-gray-900 mb-4">
            Expansive Coverage
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Strategic positioning across Utah's Wasatch Front ensures rapid response to every call
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Premium Map Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1577086664693-894d8405334a?w=800&h=800&fit=crop"
                  alt="Service coverage map"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Animated Map Points */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      top: `${20 + i * 15}%`,
                      left: `${30 + i * 10}%`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  >
                    <div className="w-4 h-4 bg-primary rounded-full" />
                    <div className="absolute inset-0 bg-primary rounded-full animate-ping" />
                  </motion.div>
                ))}
                
                <div className="absolute bottom-8 left-8 right-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="text-7xl font-bold text-white mb-2">27+</p>
                    <p className="text-2xl text-white/80 font-light">Cities Serviced</p>
                    <p className="text-lg text-white/60 font-light mt-4">
                      Salt Lake & Utah Counties
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Premium Service Areas List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-3xl font-light text-gray-900 mb-2">
                Primary Service Regions
              </h3>
              <p className="text-gray-600 font-light">
                Expert technicians stationed throughout the region
              </p>
            </div>

            {/* Featured Areas */}
            <div className="space-y-3 mb-8">
              {serviceAreas.filter(area => area.featured).map((area, index) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/service-areas/${area.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group block p-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl hover:from-black hover:to-gray-900 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                          <MapPin className="text-primary" size={24} />
                        </div>
                        <div>
                          <p className="text-white font-medium text-lg">{area.name}</p>
                          <p className="text-white/60 text-sm">Response: {area.response}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="text-white/40 group-hover:text-white transition-colors" size={20} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Expandable Areas List */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="border-t border-gray-200 pt-8"
            >
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-gray-900 transition-colors">
                  <span className="font-medium">View all {serviceAreas.length} service areas</span>
                  <motion.span
                    animate={{ rotate: 0 }}
                    whileHover={{ rotate: 45 }}
                    className="text-gray-400"
                  >
                    +
                  </motion.span>
                </summary>
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {serviceAreas.filter(area => !area.featured).map((area) => (
                    <Link
                      key={area.name}
                      href={`/service-areas/${area.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-gray-700 hover:text-gray-900 text-sm"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </details>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="mt-8"
            >
              <Link href="/service-areas">
                <motion.button
                  className="group relative px-8 py-4 bg-black text-white font-light overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center">
                    Explore All Locations
                    <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAreas