'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Home, DollarSign, Calendar, Shield, MapPin, Star, Trophy, GraduationCap } from 'lucide-react'

export default function ProvoPage() {
  const [selectedDoorType, setSelectedDoorType] = useState('raised')

  const doorTypes = {
    raised: {
      name: 'Raised Panel Steel',
      description: 'Perfect for Provo\'s mix of brick bungalows and 1970s-90s ramblers',
      features: ['Budget-friendly option', 'Excellent insulation', 'Low maintenance'],
      price: 'From $700',
      image: '/images/raised-panel.jpg'
    },
    carriage: {
      name: 'Carriage House',
      description: 'Ideal for older streets and historic downtown areas',
      features: ['Traditional aesthetics', 'Wood-grain textures', 'Decorative hardware'],
      price: 'From $1,100',
      image: '/images/carriage-door.jpg'
    },
    modern: {
      name: 'Modern Flush',
      description: 'Contemporary choice for newer subdivisions and BYU area homes',
      features: ['Clean lines', 'Smart home ready', 'Premium materials'],
      price: 'From $2,200',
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
            alt="Provo cityscape with mountains"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
        </div>
        
        <div className="container relative z-10 py-32">
          <div className="max-w-4xl">
            <div className="inline-block mb-6">
              <p className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">
                Service Area • Best-Run City in America
              </p>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-thin text-white mb-6">
              Provo
              <span className="block text-2xl lg:text-3xl font-light mt-4 text-white/80">
                Utah County Seat • Home of BYU
              </span>
            </h1>
            
            <p className="text-lg font-light text-white/80 max-w-2xl mb-8">
              As our headquarters location, we provide immediate availability and expert service 
              to Provo's diverse neighborhoods, from historic downtown to modern tech corridors.
            </p>
            
            <div className="flex items-center space-x-8 text-white/60 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>ZIP: 84601-84606</span>
              </div>
              <div className="flex items-center space-x-2">
                <Home size={16} />
                <span>64,000 Homes</span>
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
                <span className="font-light">Provo's Housing Stock</span>
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-light mb-2">Mixed Housing Ages</h3>
                  <p className="text-secondary font-light">
                    With 19.8% of homes built after 2000, Provo features a blend of brick bungalows 
                    from the mid-20th century and 1970s-90s ramblers. This diversity requires 
                    versatile garage door solutions.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">University Influence</h3>
                  <p className="text-secondary font-light">
                    BYU's presence drives demand for both rental properties and family homes. 
                    Durable, low-maintenance garage doors are essential for high-turnover 
                    student housing areas.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">Growing Tech Hub</h3>
                  <p className="text-secondary font-light">
                    As Silicon Slopes expands into Provo, newer subdivisions demand modern 
                    garage door solutions with smart home integration capabilities.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-muted p-12 relative">
              <div className="absolute top-0 right-0 p-6">
                <Trophy className="text-secondary/20" size={24} />
              </div>
              
              <h3 className="text-2xl font-light mb-8">Provo Facts</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">#1 Best-Run City</p>
                    <p className="text-sm text-secondary">
                      WalletHub ranked Provo as America's best-run city in 2025, 
                      meaning efficient services and quick garage door repairs
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">91% Graduation Rate</p>
                    <p className="text-sm text-secondary">
                      High education levels mean homeowners value quality 
                      craftsmanship and professional service
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">4th Lowest Crime Rate</p>
                    <p className="text-sm text-secondary">
                      Safe neighborhoods, but secure garage doors still essential 
                      for protecting vehicles and storage
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">5.2% Business Growth</p>
                    <p className="text-sm text-secondary">
                      Booming economy drives new construction requiring 
                      modern garage door installations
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
              <span className="font-light">For Provo Homes</span>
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

      {/* Unique Provo Considerations */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
                Local Insights
              </p>
              <h2 className="text-4xl font-thin">
                Provo-Specific
                <br />
                <span className="font-light">Garage Door Considerations</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-border p-8">
                <GraduationCap className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">BYU Student Housing</h3>
                <p className="text-secondary font-light mb-4">
                  High tenant turnover requires durable, easy-to-maintain doors. 
                  We recommend steel raised-panel doors with automatic openers 
                  for hassle-free operation.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Pro tip:</span> Keypad entry systems 
                  eliminate lost remote issues
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Calendar className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Year-Round Service</h3>
                <p className="text-secondary font-light mb-4">
                  As headquarters, we offer same-day service throughout Provo. 
                  Our average response time is under 30 minutes for emergencies.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Benefit:</span> Immediate parts availability 
                  from our local warehouse
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Home className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Historic Homes</h3>
                <p className="text-secondary font-light mb-4">
                  Older homes near downtown often have non-standard garage sizes. 
                  We specialize in custom solutions that maintain period aesthetics.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Solution:</span> Custom-sized carriage 
                  doors with modern insulation
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Shield className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Wind Resistance</h3>
                <p className="text-secondary font-light mb-4">
                  Canyon winds require reinforced doors. We install wind-rated 
                  systems that withstand Provo's unique weather patterns.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Standard:</span> All installations include 
                  wind load reinforcement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-thin mb-16">
              Provo Service Excellence
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-4xl font-thin mb-2">2,500+</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Provo Homes Serviced
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">30min</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Avg Response Time
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">$64k</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Median Income Served
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">5.0★</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Local Rating
                </p>
              </div>
            </div>
            
            <div className="mt-16">
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all"
              >
                SCHEDULE SERVICE IN PROVO
                <ArrowRight className="ml-3 w-4 h-4" strokeWidth={1} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}