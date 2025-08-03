import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-width py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-sunny-yellow rounded-full flex items-center justify-center">
                <span className="text-2xl">☀️</span>
              </div>
              <div>
                <div className="font-bold text-xl">Garages by Sonny</div>
                <div className="text-xs text-gray-400">Est. 1985</div>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Family-owned garage door service bringing sunshine to your day, 
              one repair at a time.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                <span className="sr-only">Google</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/emergency" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Emergency Repair
                </Link>
              </li>
              <li>
                <Link href="/#quote" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Warranty Info
                </Link>
              </li>
              <li>
                <Link href="/financing" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Financing Options
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Join Our Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Service Areas</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/areas/salt-lake-city" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Salt Lake City
                </Link>
              </li>
              <li>
                <Link href="/areas/west-valley-city" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  West Valley City
                </Link>
              </li>
              <li>
                <Link href="/areas/sandy-draper" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Sandy & Draper
                </Link>
              </li>
              <li>
                <Link href="/areas/utah-county" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                  Utah County
                </Link>
              </li>
              <li>
                <Link href="/areas" className="text-sunny-yellow font-semibold">
                  View All Areas →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-sunny-yellow">📞</span>
                <div>
                  <div className="font-semibold">(801) 555-0123</div>
                  <div className="text-sm text-gray-400">24/7 Emergency</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sunny-yellow">📧</span>
                <div>
                  <a href="mailto:service@garagesbysonny.com" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                    service@garagesbysonny.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sunny-yellow">📍</span>
                <div className="text-gray-400">
                  123 Sunny Lane<br />
                  Salt Lake City, UT 84101
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sunny-yellow">🕐</span>
                <div className="text-gray-400">
                  <div>Mon-Fri: 7am - 8pm</div>
                  <div>Sat-Sun: 8am - 6pm</div>
                  <div className="text-sunset-orange">24/7 Emergency</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Garages by Sonny. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-sunny-yellow transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}