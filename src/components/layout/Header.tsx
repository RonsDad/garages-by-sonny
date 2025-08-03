'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Services', href: '/services' },
    { name: 'Areas', href: '/service-areas' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-700 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-sm border-b border-border' 
          : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'py-4' : 'py-8'
        }`}>
          {/* Logo */}
          <Link href="/" className="group">
            <h1 className={`text-2xl font-thin tracking-wider transition-colors duration-500 ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}>
              GARAGES
              <span className="font-light"> BY SONNY</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-light tracking-wide transition-colors duration-300 ${
                  isScrolled ? 'text-primary hover:text-secondary' : 'text-white hover:text-white/70'
                } link-underline`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="tel:8017035047"
              className={`text-sm font-light tracking-wide transition-colors duration-300 ${
                isScrolled ? 'text-secondary hover:text-primary' : 'text-white/80 hover:text-white'
              }`}
            >
              801.703.5047
            </a>
            <Link
              href="/contact"
              className={`px-6 py-2 text-xs font-light tracking-widest border transition-all duration-500 ${
                isScrolled 
                  ? 'border-primary text-primary hover:bg-primary hover:text-white' 
                  : 'border-white text-white hover:bg-white hover:text-primary'
              }`}
            >
              SCHEDULE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden fixed inset-0 bg-white transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-2xl font-thin tracking-wider text-primary hover:text-secondary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-8 space-y-4 text-center">
              <a
                href="tel:8017035047"
                className="block text-lg font-light text-secondary"
              >
                801.703.5047
              </a>
              <Link
                href="/contact"
                className="inline-block px-8 py-3 text-sm font-light tracking-widest border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-500"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                SCHEDULE SERVICE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header