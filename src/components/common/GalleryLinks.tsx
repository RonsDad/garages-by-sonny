import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function GalleryLinks() {
  return (
    <section className="py-16 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-light text-center mb-12"
        >
          Explore Our Premium Collections
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Style Gallery Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/garage-door-styles">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-80 bg-gradient-to-br from-zinc-900 to-black rounded-lg overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-3xl font-light text-white mb-2">Style Gallery</h3>
                  <p className="text-white/70 mb-4">Discover our curated collection of premium garage door designs</p>
                  
                  <div className="flex items-center gap-2 text-white group-hover:gap-4 transition-all">
                    <span className="text-sm tracking-wider">EXPLORE STYLES</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="absolute top-8 right-8 text-6xl font-thin text-white/10">01</div>
              </motion.div>
            </Link>
          </motion.div>
          
          {/* Portfolio Gallery Link */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/portfolio-gallery">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-80 bg-gradient-to-br from-white to-gray-100 rounded-lg overflow-hidden group cursor-pointer border border-gray-200"
              >
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-3xl font-light text-black mb-2">Portfolio Gallery</h3>
                  <p className="text-black/70 mb-4">View our exceptional transformations across Utah</p>
                  
                  <div className="flex items-center gap-2 text-black group-hover:gap-4 transition-all">
                    <span className="text-sm tracking-wider">VIEW PROJECTS</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="absolute top-8 right-8 text-6xl font-thin text-black/10">02</div>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}