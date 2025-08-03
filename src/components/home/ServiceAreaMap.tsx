'use client'

import { useState } from 'react'

const serviceAreas = [
  { name: 'Salt Lake City', responseTime: '20-30 min', lat: 40.7608, lng: -111.8910 },
  { name: 'West Valley City', responseTime: '25-35 min', lat: 40.6916, lng: -112.0011 },
  { name: 'South Jordan', responseTime: '30-40 min', lat: 40.5621, lng: -111.9297 },
  { name: 'Sandy', responseTime: '25-35 min', lat: 40.5649, lng: -111.8389 },
  { name: 'Draper', responseTime: '30-40 min', lat: 40.5246, lng: -111.8638 },
  { name: 'Lehi', responseTime: '35-45 min', lat: 40.3916, lng: -111.8508 },
  { name: 'American Fork', responseTime: '35-45 min', lat: 40.3769, lng: -111.7957 },
  { name: 'Orem', responseTime: '40-50 min', lat: 40.2969, lng: -111.6946 },
  { name: 'Provo', responseTime: '45-55 min', lat: 40.2338, lng: -111.6585 },
  { name: 'Eagle Mountain', responseTime: '45-55 min', lat: 40.3141, lng: -112.0068, special: true },
  { name: 'Saratoga Springs', responseTime: '40-50 min', lat: 40.3491, lng: -111.9046, special: true },
  { name: 'Park City', responseTime: '45-60 min', lat: 40.6461, lng: -111.4980 },
]

export default function ServiceAreaMap() {
  const [selectedArea, setSelectedArea] = useState<typeof serviceAreas[0] | null>(null)
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)

  return (
    <section className="section-padding bg-light-gray">
      <div className="container-width">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Serving All of <span className="text-sunny-yellow">Salt Lake Valley</span>
          </h2>
          <p className="text-lg text-gray-600">
            Click on any city to see our guaranteed response time
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="relative bg-gradient-to-br from-sky-blue/10 to-sunny-yellow/10 rounded-2xl p-8 h-[500px] flex items-center justify-center">
            <div className="text-center">
              <svg viewBox="0 0 400 500" className="w-full h-full max-w-md">
                <defs>
                  <radialGradient id="areaGradient">
                    <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#87CEEB" stopOpacity="0.1" />
                  </radialGradient>
                </defs>
                
                <circle cx="200" cy="150" r="120" fill="url(#areaGradient)" />
                
                {serviceAreas.map((area, index) => {
                  const angle = (index / serviceAreas.length) * 2 * Math.PI
                  const radius = area.special ? 140 : 100
                  const x = 200 + radius * Math.cos(angle)
                  const y = 250 + radius * Math.sin(angle) * 0.7
                  
                  return (
                    <g key={area.name}>
                      <circle
                        cx={x}
                        cy={y}
                        r={area.special ? 8 : 6}
                        fill={area.special ? '#FF6B35' : '#87CEEB'}
                        className="cursor-pointer transition-all duration-200 hover:r-10"
                        onMouseEnter={() => setHoveredArea(area.name)}
                        onMouseLeave={() => setHoveredArea(null)}
                        onClick={() => setSelectedArea(area)}
                      />
                      {hoveredArea === area.name && (
                        <text
                          x={x}
                          y={y - 15}
                          textAnchor="middle"
                          className="text-xs font-semibold fill-charcoal"
                        >
                          {area.name}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>
              <p className="text-sm text-gray-500 mt-4">
                Interactive service area map • Click any location for details
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Our Service Areas</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {serviceAreas.map((area) => (
                <button
                  key={area.name}
                  onClick={() => setSelectedArea(area)}
                  className={`p-4 rounded-lg text-left transition-all duration-200 ${
                    selectedArea?.name === area.name
                      ? 'bg-sunny-yellow text-charcoal shadow-lg transform scale-105'
                      : 'bg-white hover:shadow-md'
                  } ${area.special ? 'ring-2 ring-sunset-orange' : ''}`}
                >
                  <div className="font-semibold flex items-center justify-between">
                    {area.name}
                    {area.special && (
                      <span className="text-xs bg-sunset-orange text-white px-2 py-1 rounded-full">
                        New!
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {area.responseTime}
                  </div>
                </button>
              ))}
            </div>

            {selectedArea && (
              <div className="mt-6 p-6 bg-sky-blue/10 rounded-xl animate-fade-in">
                <h4 className="font-bold text-lg mb-2">{selectedArea.name}</h4>
                <p className="text-gray-600 mb-4">
                  Guaranteed response time: <span className="font-semibold">{selectedArea.responseTime}</span>
                </p>
                <a
                  href={`tel:801-555-0123`}
                  className="btn-primary inline-block"
                >
                  Call for {selectedArea.name} Service
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}