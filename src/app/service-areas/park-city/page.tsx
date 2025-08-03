'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Home, DollarSign, Calendar, Shield, MapPin, Mountain, Film, Snowflake } from 'lucide-react'

export default function ParkCityPage() {
  const [selectedDoorType, setSelectedDoorType] = useState('modern')

  const doorTypes = {
    modern: {
      name: 'Modern Flush/Plank',
      description: 'Perfect for Park City\'s upscale mountain homes and contemporary architecture',
      features: ['Horizontal wood-look planks', 'Dark wood or composite materials', 'Minimalist aesthetic'],
      price: 'From $3,500',
      image: '/images/modern-flush.jpg'
    },
    glass: {
      name: 'Full-View Glass',
      description: 'Ideal for capturing mountain views and natural light',
      features: ['Aluminum frames', 'Insulated glass panels', 'Contemporary appearance'],
      price: 'From $4,200',
      image: '/images/full-view-glass.jpg'
    },
    carriage: {
      name: 'Carriage House Elite',
      description: 'Mountain lodge aesthetics with modern functionality',
      features: ['Wood-grain finishes', 'Decorative hardware', 'WindCode® reinforcement'],
      price: 'From $2,800',
      image: '/images/carriage-door.jpg'
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/Scenary.png"
            alt="Park City mountain resort"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
        </div>
        
        <div className="container relative z-10 py-32">
          <div className="max-w-4xl">
            <div className="inline-block mb-6">
              <p className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">
                Service Area • Olympic Host City
              </p>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-thin text-white mb-6">
              Park City
              <span className="block text-2xl lg:text-3xl font-light mt-4 text-white/80">
                Ski Capital • Film Festival Home
              </span>
            </h1>
            
            <p className="text-lg font-light text-white/80 max-w-2xl mb-8">
              From Main Street's historic charm to world-class ski resorts, we provide premium 
              garage door services matching Park City's luxury mountain lifestyle.
            </p>
            
            <div className="flex items-center space-x-8 text-white/60 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>ZIP: 84060, 84098</span>
              </div>
              <div className="flex items-center space-x-2">
                <Home size={16} />
                <span>8,400 Residents</span>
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
                Mountain Expertise
              </p>
              <h2 className="text-4xl font-thin mb-8">
                Understanding
                <br />
                <span className="font-light">Park City's Premium Market</span>
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-light mb-2">Luxury Mountain Estates</h3>
                  <p className="text-secondary font-light">
                    With homes averaging over $1 million, Park City demands the highest 
                    quality garage doors. Modern flush and full-view glass doors complement 
                    contemporary mountain architecture.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">Historic Main Street</h3>
                  <p className="text-secondary font-light">
                    Over 400 historic buildings require careful consideration. Carriage-house 
                    doors with authentic detailing preserve the mining town character while 
                    providing modern insulation.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-2">Extreme Weather Demands</h3>
                  <p className="text-secondary font-light">
                    Heavy snow loads and temperature swings require reinforced doors with 
                    superior insulation. All our installations include wind and snow load 
                    ratings for mountain conditions.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-muted p-12 relative">
              <div className="absolute top-0 right-0 p-6">
                <Mountain className="text-secondary/20" size={24} />
              </div>
              
              <h3 className="text-2xl font-light mb-8">Park City Facts</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">7,300 Skiable Acres</p>
                    <p className="text-sm text-secondary">
                      Largest ski resort in the US means year-round tourism 
                      and demand for vacation home garage services
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">Sundance Film Festival</p>
                    <p className="text-sm text-secondary">
                      Annual influx of 89,000 visitors requires properties to 
                      maintain perfect curb appeal year-round
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">400+ Miles of Trails</p>
                    <p className="text-sm text-secondary">
                      Mountain biking capital status means garages need space 
                      for gear storage and easy access
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-[1px] bg-secondary/30 mt-3" />
                  <div>
                    <p className="font-light mb-1">2034 Winter Olympics</p>
                    <p className="text-sm text-secondary">
                      Returning Olympic venue drives property values and 
                      renovation projects requiring premium garage doors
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
              Premium Solutions
            </p>
            <h2 className="text-4xl font-thin">
              Recommended Garage Doors
              <br />
              <span className="font-light">For Park City Properties</span>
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

      {/* Unique Park City Considerations */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-light tracking-[0.3em] text-secondary uppercase mb-4">
                Mountain Living
              </p>
              <h2 className="text-4xl font-thin">
                Park City-Specific
                <br />
                <span className="font-light">Installation Considerations</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-border p-8">
                <Snowflake className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Snow Load Requirements</h3>
                <p className="text-secondary font-light mb-4">
                  Park City averages 300+ inches of snow annually. We install 
                  reinforced tracks and heavy-duty springs rated for extreme 
                  snow loads.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Standard:</span> All doors include 
                  90mph wind rating
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Film className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Celebrity Privacy</h3>
                <p className="text-secondary font-light mb-4">
                  Many homes require enhanced security and privacy features. 
                  We offer smart access systems and reinforced doors for 
                  high-profile residents.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Options:</span> Biometric access, 
                  camera integration
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Home className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Vacation Home Service</h3>
                <p className="text-secondary font-light mb-4">
                  With 70% second homes, we provide remote monitoring and 
                  emergency response for absentee owners. Smart garage systems 
                  allow control from anywhere.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Feature:</span> 24/7 monitoring 
                  available
                </p>
              </div>
              
              <div className="border border-border p-8">
                <Mountain className="text-secondary mb-4" size={32} strokeWidth={1} />
                <h3 className="text-xl font-light mb-4">Altitude Adjustments</h3>
                <p className="text-secondary font-light mb-4">
                  At 7,000+ feet elevation, garage door openers require 
                  calibration adjustments. Our technicians are trained in 
                  high-altitude installations.
                </p>
                <p className="text-sm font-light">
                  <span className="text-primary">Benefit:</span> Optimal performance 
                  year-round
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
              Park City Service Excellence
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-4xl font-thin mb-2">500+</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Luxury Homes Serviced
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">$130k</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Area Median Income
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">1hr</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Emergency Response
                </p>
              </div>
              <div>
                <p className="text-4xl font-thin mb-2">15yr</p>
                <p className="text-xs font-light text-white/60 uppercase tracking-wider">
                  Average Door Lifespan
                </p>
              </div>
            </div>
            
            <div className="mt-16">
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-white text-primary text-sm font-light tracking-wider hover:bg-gray-100 transition-all"
              >
                SCHEDULE PREMIUM SERVICE IN PARK CITY
                <ArrowRight className="ml-3 w-4 h-4" strokeWidth={1} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}