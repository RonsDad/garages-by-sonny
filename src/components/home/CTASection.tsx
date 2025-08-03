'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Calendar, ArrowRight } from 'lucide-react'

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-white to-black">
      {/* Premium Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-900 to-black" />
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff11_1px,transparent_1px),linear-gradient(to_bottom,#ffffff11_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Premium Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-7xl font-thin text-white mb-8"
          >
            Schedule Your Expert
            <span className="block text-7xl lg:text-8xl font-bold mt-2">
              Garage Door Service
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 mb-12 font-light max-w-2xl mx-auto"
          >
            Professional technicians ready to solve your garage door issues today. 
            Free estimates on all services.
          </motion.p>

          {/* Premium CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <a href="tel:8017035047">
              <motion.button
                className="group relative px-10 py-5 bg-white text-black font-medium text-lg overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center">
                  <Phone className="mr-3" size={20} />
                  Direct Consultation
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </a>
            
            <Link href="/contact">
              <motion.button
                className="group relative px-10 py-5 border border-white/20 text-white font-light text-lg overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center">
                  Schedule at Your Convenience
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/5"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>
          </motion.div>

          {/* Availability Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-white/50 font-light"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Currently Available</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20" />
            <span>Response Time: Under 30 Minutes</span>
            <div className="hidden sm:block w-px h-4 bg-white/20" />
            <span>24/7 Emergency Service</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Premium Bottom Accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </section>
  )
}

export default CTASection