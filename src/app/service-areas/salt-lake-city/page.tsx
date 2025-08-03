'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Home, DollarSign, Calendar, Shield, MapPin, Sparkles } from 'lucide-react'

export default function SaltLakeCityPage() {
  const [selectedDoorType, setSelectedDoorType] = useState('carriage')

  const doorTypes = {
    carriage: {
      name: 'Carriage House',
      description: 'Perfect for historic Avenues and Sugar House neighborhoods',
      features: ['Wood or composite materials', 'Cross-bracing details', 'Decorative hardware'],
      price: 'From $1,200',
      image: '/images/carriage-door.jpg'
    },
    raised: {
      name: 'Raised Panel Steel',
      description: 'Ideal for mid-century homes in Rose Park and Millcreek',
      features: ['Durable steel construction', 'Low maintenance', 'Energy efficient'],
      price: 'From $800',
      image: '/images/raised-panel.jpg'
    },
    modern: {
      name: 'Modern Flush',
      description: 'Contemporary option for Federal Heights renovations',
      features: ['Sleek horizontal lines', 'Premium finishes', 'Smart home compatible'],
      price: 'From $2,500',
      image: '/images/modern-flush.jpg'
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/Scenary.png"
            alt="Salt Lake City skyline"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
        </div>
        
        <div className="container relative z-10 py-32">
          <div className="max-w-4xl">
            <div className="inline-block mb-6">
              <p className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">
                Service Area
              </p>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-thin text-white mb-6">
              Salt Lake City
              <span className="block text-2xl lg:text-3xl font-light mt-4 text-white/80">
                Utah's Capital • Est. 1847
              </span>
            </h1>
            
            <p className="text-lg font-light text-white/80 max-w-2xl mb-8">
              From the historic Avenues to modern Federal Heights, we provide expert garage door 
              services tailored to Salt Lake City's diverse architectural heritage.
            </p>
            
            <div className="flex items-center space-x-8 text-white/60 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>ZIP: 84101-84199</span>
              </div>
              <div className="flex items-center space-x-2">
                <Home size={16} />
                <span>50+ Neighborhoods</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Area Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
                Local Expertise
              </p>
              <h2 className="text-4xl font-thin mb-8">
                Understanding
                <br />
                <span className="font-light">Salt Lake City Homes</span>
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-light mb-2">Historic Districts</h3>
                  <p className="text-secondary font-light">
                    The Avenues, Capitol Hill, and Sugar House feature Queen Anne, Victorian, 
                    and Craftsman homes built between 1860-1930. These areas require custom 
                    garage door solutions that preserve architectural integrity.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">Mid-Century Neighborhoods</h3>
                  <p className="text-secondary font-light">
                    Rose Park, Millcreek, and Glendale showcase post-war brick ranches and 
                    split-levels. Durable raised-panel doors complement these practical homes.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">Modern Developments</h3>
                  <p className="text-secondary font-light">
                    Federal Heights and newer infill projects demand contemporary solutions 
                    like full-view glass or modern flush doors.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-muted p-12 relative">
              <div className="absolute top-0 right-0 p-6">
                <Sparkles className="text-secondary/20" size={24} />
              </div>
              
              <h3 className="text-2xl font-light mb-8">Salt Lake City Facts</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">Olympic Legacy</p>
                    <p className="text-sm text-secondary">
                      Home to the 2002 Winter Olympics and selected for 2034, 
                      bringing world-class infrastructure and pride
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">Grid System Navigation</p>
                    <p className="text-sm text-secondary">
                      Streets numbered from Temple Square make finding addresses easy—
                      including quick service calls to your home
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">Elevation: 4,300 feet</p>
                    <p className="text-sm text-secondary">
                      Higher altitude means garage door springs work harder and 
                      may need more frequent adjustment
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">Four Distinct Seasons</p>
                    <p className="text-sm text-secondary">
                      Temperature swings from 100°F summers to snowy winters require 
                      properly insulated and sealed garage doors
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Garage Door Recommendations */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
              Tailored Solutions
            </p>
            <h2 className="text-4xl font-thin">
              Recommended Garage Doors
              <br />
              <span className="font-light">For Salt Lake City Homes</span>
            </h2>
          </div>
          
          <div className="max-w-6xl mx-auto">
            {/* Door Type Selector */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {Object.entries(doorTypes).map(([key, type]) => (
                <button
                  key={key}
                  onClick={() => setSelectedDoorType(key)}
                  className={`px-8 py-3 text-sm font-light tracking-wider transition-all duration-300 ${
                    selectedDoorType === key 
                      ? 'bg-primary text-white' 
                      : 'bg-white text-primary hover:bg-gray-50'
                  }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
            
            {/* Selected Door Details */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="bg-white p-12">
                <h3 className="text-2xl font-light mb-4">
                  {doorTypes[selectedDoorType].name}
                </h3>
                <p className="text-secondary font-light mb-8">
                  {doorTypes[selectedDoorType].description}
                </p>
                
                <div className="space-y-4 mb-8">
                  {doorTypes[selectedDoorType].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-sm font-light">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-baseline justify-between pt-8 border-t">
                  <div>
                    <p className="text-xs text-secondary uppercase tracking-wider mb-1">
                      Starting Price
                    </p>
                    <p className="text-2xl font-light">{doorTypes[selectedDoorType].price}</p>
                  </div>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center text-sm font-light tracking-wider text-primary hover:text-secondary transition-colors"
                  >
                    GET QUOTE
                    <ArrowRight className="ml-2 w-4 h-4" strokeWidth={1} />
                  </Link>
                </div>
              </div>
              
              <div className="relative h-[400px] bg-gray-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs font-light text-secondary uppercase tracking-wider">
                    {doorTypes[selectedDoorType].name} Visualization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhood Breakdown */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="mb-12">
            <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
              Neighborhood Guide
            </p>
            <h2 className="text-4xl font-thin">
              Service by
              <br />
              <span className="font-light">Neighborhood</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'The Avenues',
                zip: '84103',
                income: '$81k',
                style: 'Victorian, Craftsman',
                recommendation: 'Custom wood carriage doors'
              },
              {
                name: 'Sugar House',
                zip: '84105',
                income: '$94k',
                style: 'Brick bungalows',
                recommendation: 'Carriage or raised-panel'
              },
              {
                name: 'Federal Heights',
                zip: '84103',
                income: '$81k',
                style: 'Colonial to modern',
                recommendation: 'Modern flush or custom'
              },
              {
                name: 'Rose Park',
                zip: '84116',
                income: '$69k',
                style: 'Post-war brick',
                recommendation: 'Raised-panel steel'
              },
              {
                name: 'Millcreek',
                zip: '84106',
                income: '$98k',
                style: '1940s-70s ranches',
                recommendation: 'Raised-panel or carriage'
              },
              {
                name: 'Downtown',
                zip: '84102',
                income: '$50k',
                style: 'Urban lofts',
                recommendation: 'Full-view glass'
              }
            ].map((neighborhood) => (
              <div key={neighborhood.name} className="border border-border p-8 hover:border-primary transition-colors">
                <h3 className="text-xl font-light mb-4">{neighborhood.name}</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary">ZIP Code</span>
                    <span>{neighborhood.zip}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Median Income</span>
                    <span>{neighborhood.income}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Architecture</span>
                    <span>{neighborhood.style}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-secondary uppercase tracking-wider mb-1">
                      Recommended
                    </p>
                    <p className="font-light">{neighborhood.recommendation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-thin mb-16">
              Salt Lake City Service Statistics
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-4xl font-thin mb-2">1,200+</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Doors Serviced
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">45min</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Avg Response Time
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">15+</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Years Serving SLC
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">24/7</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Emergency Service
                </p>
              </div>
            </div>
            
            <div className="mt-16">
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all"
              >
                SCHEDULE SERVICE IN SALT LAKE CITY
                <ArrowRight className="ml-3 w-4 h-4" strokeWidth={1} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}