'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container-width">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sunny-yellow rounded-full flex items-center justify-center">
              <span className="text-2xl">☀️</span>
            </div>
            <div>
              <div className="font-bold text-xl">Garages by Sonny</div>
              <div className="text-xs text-gray-600">Premium Service, Fair Prices</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/#services" className="hover:text-sunny-yellow transition-colors">
              Services
            </Link>
            <Link href="/areas" className="hover:text-sunny-yellow transition-colors">
              Service Areas
            </Link>
            <Link href="/about" className="hover:text-sunny-yellow transition-colors">
              About
            </Link>
            <Link href="/blog" className="hover:text-sunny-yellow transition-colors">
              Tips & Guides
            </Link>
            <Link href="/#quote" className="hover:text-sunny-yellow transition-colors">
              Get Quote
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:801-555-0123"
              className="hidden sm:flex items-center gap-2 text-sunset-orange font-bold"
            >
              <span className="text-2xl">📞</span>
              <div>
                <div className="text-sm">24/7 Emergency</div>
                <div>(801) 555-0123</div>
              </div>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/#services"
                className="hover:text-sunny-yellow transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/areas"
                className="hover:text-sunny-yellow transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Service Areas
              </Link>
              <Link
                href="/about"
                className="hover:text-sunny-yellow transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/blog"
                className="hover:text-sunny-yellow transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tips & Guides
              </Link>
              <a
                href="tel:801-555-0123"
                className="btn-emergency sm:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                📞 Call Emergency Service
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}