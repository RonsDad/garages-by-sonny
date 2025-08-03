'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'

const serviceAreas = [
  {
    region: 'Salt Lake County',
    areas: [
      { name: 'Salt Lake City', featured: true },
      { name: 'South Jordan', featured: true },
      { name: 'West Jordan', featured: true },
      { name: 'Sandy' },
      { name: 'Draper' },
      { name: 'Murray' },
      { name: 'Taylorsville' },
      { name: 'West Valley City' },
      { name: 'Cottonwood Heights' },
      { name: 'Holladay' },
      { name: 'Millcreek' },
    ]
  },
  {
    region: 'Utah County',
    areas: [
      { name: 'Provo', featured: true },
      { name: 'Orem' },
      { name: 'Lehi' },
      { name: 'American Fork' },
      { name: 'Spanish Fork' },
      { name: 'Springville' },
      { name: 'Lindon' },
      { name: 'Saratoga Springs' },
      { name: 'Eagle Mountain' },
    ]
  },
  {
    region: 'Summit County',
    areas: [
      { name: 'Park City', featured: true },
      { name: 'Kamas' },
      { name: 'Coalville' },
    ]
  },
  {
    region: 'Davis County',
    areas: [
      { name: 'Bountiful' },
      { name: 'Layton' },
      { name: 'Kaysville' },
      { name: 'Farmington' },
      { name: 'Centerville' },
    ]
  }
]

export default function ServiceAreasPage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)

  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape3.png"
        subtitle="Service Coverage"
        title="Serving Utah's Finest Communities"
        description="With strategic positioning throughout the Wasatch Front, we deliver prompt, professional service to Utah's most distinguished neighborhoods."
      />

      {/* Service Areas Grid */}
      <section className="py-20 bg-muted">
        <div className="container">
          {/* Region Tabs */}
          <div className="flex flex-wrap gap-4 mb-16 pb-8 border-b border-border">
            <button
              onClick={() => setSelectedRegion(null)}
              className={`px-6 py-2 text-sm font-light tracking-wider transition-all duration-300 ${
                !selectedRegion 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-secondary hover:text-primary'
              }`}
            >
              ALL REGIONS
            </button>
            {serviceAreas.map((region) => (
              <button
                key={region.region}
                onClick={() => setSelectedRegion(region.region)}
                className={`px-6 py-2 text-sm font-light tracking-wider transition-all duration-300 ${
                  selectedRegion === region.region 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {region.region.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Areas Display */}
          <div className="space-y-16">
            {serviceAreas
              .filter(region => !selectedRegion || region.region === selectedRegion)
              .map((region) => (
                <div key={region.region}>
                  <h3 className="text-2xl font-light mb-8">{region.region}</h3>
                  <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {region.areas.map((area) => (
                      <Link
                        key={area.name}
                        href={`/service-areas/${area.name.toLowerCase().replace(/\s+/g, '-')}`}
                        className={`group relative p-8 bg-white border transition-all duration-500 hover:border-primary ${
                          area.featured ? 'border-primary' : 'border-border'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-lg font-light mb-2 group-hover:translate-x-1 transition-transform duration-300">
                              {area.name}
                            </h4>
                            {area.featured && (
                              <p className="text-xs font-light text-secondary uppercase tracking-wider">
                                Primary Service Area
                              </p>
                            )}
                          </div>
                          <ArrowRight 
                            className="text-secondary group-hover:text-primary transition-colors duration-300" 
                            size={16} 
                            strokeWidth={1} 
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-thin mb-6">
              Not Listed?
              <br />
              <span className="font-light">We Likely Service Your Area</span>
            </h2>
            <p className="text-lg font-light text-white/80 mb-10 max-w-2xl mx-auto">
              Our service radius extends throughout the greater Salt Lake metropolitan area. 
              Contact us to confirm availability in your location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all duration-500"
              >
                CHECK AVAILABILITY
                <ArrowRight className="ml-3 w-4 h-4" strokeWidth={1} />
              </Link>
              <a 
                href="tel:8017035047"
                className="inline-flex items-center justify-center px-8 py-4 border border-white text-white text-sm font-light tracking-wider hover:bg-white hover:text-primary transition-all duration-500"
              >
                CALL 801.703.5047
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Minimal */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-light mb-8">
                Strategic Coverage Across
                <br />
                <span className="font-thin">The Wasatch Front</span>
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Rapid Response</h4>
                    <p className="text-sm font-light text-secondary">
                      Average response time under 2 hours for emergency service calls
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Comprehensive Coverage</h4>
                    <p className="text-sm font-light text-secondary">
                      Serving residential and commercial properties within a 50-mile radius
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-[1px] bg-primary mt-3" />
                  <div>
                    <h4 className="font-light mb-2">Local Expertise</h4>
                    <p className="text-sm font-light text-secondary">
                      Deep knowledge of local building codes and architectural styles
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] bg-muted flex items-center justify-center">
              <MapPin className="text-secondary/20" size={120} strokeWidth={0.5} />
              <p className="absolute bottom-8 left-8 text-xs font-light text-secondary uppercase tracking-wider">
                Interactive Map Coming Soon
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
