'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Quote, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Natalie F.',
    location: 'Salt Lake City',
    source: 'Facebook',
    rating: 5,
    text: 'They arrived the same day I called and assessed my garage door issue. The next day they had it fixed efficiently! No unnecessary upselling - they simply repaired what was needed at a fair price.',
    highlight: 'Same day service',
  },
  {
    name: 'Douglas T.',
    location: 'Park City',
    source: 'BBB.org',
    rating: 5,
    text: 'Vacation home owner here - our keypad failed during our visit. They arrived on time, diagnosed the issue immediately, and fixed it in minutes. Rare to find such professional service.',
    highlight: 'Vacation home expertise',
  },
  {
    name: 'Caleb H.',
    location: 'Provo',
    source: 'BBB.org',
    rating: 5,
    text: 'Outstanding service from start to finish! The attention to detail and craftsmanship exceeded all expectations. Will definitely call them for any future needs.',
    highlight: 'Exceptional craftsmanship',
  },
]

const Testimonials = () => {
  return (
    <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl lg:text-7xl font-thin text-gray-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            The true measure of our excellence lies in the words of those we serve
          </p>
        </motion.div>

        {/* Premium Testimonial Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <motion.div
                className="h-full bg-white border border-gray-100 p-10 hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -10 }}
              >
                {/* Quote Icon */}
                <Quote className="text-gray-100 mb-6" size={48} />
                
                {/* Rating */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.2 + i * 0.1 }}
                    >
                      <Star size={20} className="text-black fill-current" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-8 font-light">
                  "{testimonial.text}"
                </p>

                {/* Highlight */}
                <div className="mb-8">
                  <span className="text-sm font-medium text-black/60 uppercase tracking-wider">
                    {testimonial.highlight}
                  </span>
                </div>

                {/* Client Info */}
                <div className="border-t border-gray-100 pt-6">
                  <p className="font-medium text-gray-900 text-lg">{testimonial.name}</p>
                  <p className="text-gray-500 font-light">{testimonial.location}</p>
                  <p className="text-sm text-gray-400 mt-1">via {testimonial.source}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Sophisticated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center space-x-12 mb-12">
            <div>
              <p className="text-5xl font-bold text-gray-900">500+</p>
              <p className="text-gray-500 font-light">5-Star Reviews</p>
            </div>
            <div className="w-px h-16 bg-gray-300" />
            <div>
              <p className="text-5xl font-bold text-gray-900">4.9</p>
              <p className="text-gray-500 font-light">Average Rating</p>
            </div>
            <div className="w-px h-16 bg-gray-300" />
            <div>
              <p className="text-5xl font-bold text-gray-900">98%</p>
              <p className="text-gray-500 font-light">Would Recommend</p>
            </div>
          </div>
        </motion.div>

        {/* Premium CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-8 text-lg font-light">
            Join thousands of satisfied homeowners across Utah
          </p>
          <Link href="/contact">
            <motion.button
              className="group relative px-10 py-5 bg-black text-white font-medium overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center">
                Schedule Your Consultation
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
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
      </div>
    </section>
  )
}

export default Testimonials