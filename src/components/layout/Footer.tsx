import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const links = {
    services: [
      { name: 'Spring Repair', href: '/services/spring-repair' },
      { name: 'Door Installation', href: '/services/installation' },
      { name: 'Opener Services', href: '/services/opener-repair' },
      { name: 'Maintenance', href: '/services/repair' },
    ],
    company: [
      { name: 'About', href: '/about' },
      { name: 'Gallery', href: '/gallery' },
      { name: 'Service Areas', href: '/service-areas' },
      { name: 'Contact', href: '/contact' },
    ]
  }

  return (
    <footer className="bg-white border-t border-border">
      {/* Main Footer */}
      <div className="container py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <h2 className="text-2xl font-thin tracking-wider">
                GARAGES
                <span className="font-light"> BY SONNY</span>
              </h2>
            </Link>
            <p className="text-sm font-light text-secondary leading-relaxed max-w-md mb-8">
              Premium garage door services delivered with exceptional craftsmanship 
              and unwavering attention to detail throughout Utah.
            </p>
            <div className="space-y-2">
              <a 
                href="tel:8017035047" 
                className="block text-sm font-light text-primary hover:text-secondary transition-colors"
              >
                801.703.5047
              </a>
              <p className="text-sm font-light text-secondary">
                24/7 Emergency Service Available
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {links.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm font-light text-primary hover:text-secondary transition-colors duration-300 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm font-light text-primary hover:text-secondary transition-colors duration-300 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-light text-secondary">
              © {currentYear} Garages by Sonny. All rights reserved.
            </p>
            <div className="flex items-center space-x-8">
              <Link 
                href="/privacy" 
                className="text-xs font-light text-secondary hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-xs font-light text-secondary hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer