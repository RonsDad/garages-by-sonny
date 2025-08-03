'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import Link from 'next/link'

interface Video {
  id: number
  src: string
  poster: string
  title: string
  subtitle: string
  description: string
  buttonText: string
  buttonLink: string
}

const videos: Video[] = [
  {
    id: 1,
    src: '/videos/spring-repair.mp4',
    poster: 'https://images.unsplash.com/photo-1565445034135-e464a768b6de?w=1920&h=1080&fit=crop',
    title: 'Spring',
    subtitle: 'Repair Services',
    description: 'Expert spring replacement and repair services for all garage door types.',
    buttonText: 'Learn About Spring Repair',
    buttonLink: '/services/spring-repair'
  },
  {
    id: 2,
    src: '/videos/door-installation.mp4',
    poster: 'https://images.unsplash.com/photo-1562113130-3c5a94e7c126?w=1920&h=1080&fit=crop',
    title: 'Door',
    subtitle: 'Installation',
    description: 'Professional installation of premium garage doors with custom options.',
    buttonText: 'Explore Installation Options',
    buttonLink: '/services/installation'
  },
  {
    id: 3,
    src: '/videos/opener-services.mp4',
    poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop',
    title: 'Opener',
    subtitle: 'Services',
    description: 'Smart garage door opener repair, programming, and upgrades.',
    buttonText: 'View Opener Services',
    buttonLink: '/services/opener-repair'
  },
  {
    id: 4,
    src: '/videos/general-repairs.mp4',
    poster: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1920&h=1080&fit=crop',
    title: 'General',
    subtitle: 'Repairs',
    description: 'Complete maintenance and repair solutions for smooth operation.',
    buttonText: 'See All Repairs',
    buttonLink: '/services/repair'
  }
]

const VideoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        handleNext()
      }, 10000) // Change every 10 seconds
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [currentIndex, isPlaying])

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1))
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  return (
    <section className="relative bg-black overflow-hidden">
      {/* Video Container */}
      <div className="relative h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <motion.div
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: "linear" }}
              className="absolute inset-0"
            >
              <img
                src={videos[currentIndex].poster}
                alt={videos[currentIndex].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/50" />
            
            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-4xl">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    <h2 className="text-8xl lg:text-9xl font-thin text-white mb-2">
                      {videos[currentIndex].title}
                    </h2>
                    <p className="text-3xl lg:text-4xl font-light text-white/80 mb-8">
                      {videos[currentIndex].subtitle}
                    </p>
                  </motion.div>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="text-xl text-white/60 mb-12 max-w-2xl font-light leading-relaxed"
                  >
                    {videos[currentIndex].description}
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                  >
                    <Link href={videos[currentIndex].buttonLink}>
                      <motion.button
                        className="group relative px-8 py-4 border border-white/20 text-white font-light text-lg overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10 flex items-center">
                          {videos[currentIndex].buttonText}
                          <ChevronRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                        </span>
                        <motion.div 
                          className="absolute inset-0 bg-white/10"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Progress Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10 z-20">
        <motion.div
          className="h-full bg-white"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 10, ease: "linear" }}
          key={currentIndex}
        />
      </div>

      {/* Sophisticated Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-20">
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex items-center space-x-6">
              <motion.button
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </motion.button>
              <motion.button
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </motion.button>
            </div>

            {/* Center - Page Numbers */}
            <div className="hidden md:flex items-center space-x-8">
              {videos.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`font-light transition-all ${
                    index === currentIndex
                      ? 'text-white text-2xl'
                      : 'text-white/40 hover:text-white/60'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.button>
              ))}
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-6">
              <motion.button
                onClick={handlePrevious}
                aria-label="Previous"
                className="text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={24} />
              </motion.button>
              <motion.button
                onClick={handleNext}
                aria-label="Next"
                className="text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Side Navigation Titles */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <div className="space-y-4">
          {videos.map((video, index) => (
            <motion.button
              key={video.id}
              onClick={() => setCurrentIndex(index)}
              className={`text-right transition-all ${
                index === currentIndex
                  ? 'text-white'
                  : 'text-white/20 hover:text-white/40'
              }`}
              whileHover={{ x: -10 }}
            >
              <p className={`font-light ${
                index === currentIndex ? 'text-lg' : 'text-sm'
              }`}>
                {video.subtitle}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VideoCarousel