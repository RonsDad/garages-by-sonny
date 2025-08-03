'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Layers, Image } from 'lucide-react'

export default function GalleryShowcase() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Premium Gallery Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our sophisticated garage door styles and view our portfolio of exceptional installations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Door Styles Gallery Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/garage-door-styles">
              <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 h-80 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex flex-col justify-between p-8">
                  <div>
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Layers className="text-white" size={28} />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      Door Styles
                    </h3>
                    <p className="text-gray-300 text-lg">
                      Discover our premium collection of garage door designs
                    </p>
                  </div>
                  
                  <div className="flex items-center text-white group-hover:translate-x-2 transition-transform duration-300">
                    <span className="font-semibold mr-2">Explore Styles</span>
                    <ArrowRight size={20} />
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              </div>
            </Link>
          </motion.div>

          {/* Portfolio Gallery Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/portfolio-gallery">
              <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-dark h-80 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex flex-col justify-between p-8">
                  <div>
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Image className="text-white" size={28} />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      Portfolio
                    </h3>
                    <p className="text-white/90 text-lg">
                      View our exceptional garage door installations
                    </p>
                  </div>
                  
                  <div className="flex items-center text-white group-hover:translate-x-2 transition-transform duration-300">
                    <span className="font-semibold mr-2">View Portfolio</span>
                    <ArrowRight size={20} />
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Premium CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Experience the difference of premium garage door solutions
          </p>
          <Link href="/contact">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105">
              <span className="relative z-10">Schedule a Consultation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}