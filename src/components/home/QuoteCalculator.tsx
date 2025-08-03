'use client'

import { useState } from 'react'

const serviceTypes = [
  { id: 'emergency', name: 'Emergency Repair' },
  { id: 'spring', name: 'Spring Replacement' },
  { id: 'opener', name: 'Opener Repair' },
  { id: 'installation', name: 'New Door Installation' },
  { id: 'maintenance', name: 'Maintenance Service' },
]

const doorTypes = [
  { id: 'single', name: 'Single Car', multiplier: 1 },
  { id: 'double', name: 'Double Car', multiplier: 1.5 },
  { id: 'custom', name: 'Custom Size', multiplier: 1.8 },
]

export default function QuoteCalculator() {
  const [step, setStep] = useState(1)
  const [serviceType, setServiceType] = useState('')
  const [doorType, setDoorType] = useState('')
  const [issue, setIssue] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '', email: '' })

  const handleSubmit = () => {
    setStep(4)
  }

  const resetCalculator = () => {
    setStep(1)
    setServiceType('')
    setDoorType('')
    setIssue('')
    setContact({ name: '', phone: '', email: '' })
  }

  return (
    <section id="quote" className="section-padding">
      <div className="container-width">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Your <span className="text-sunny-yellow">Instant Quote</span>
            </h2>
            <p className="text-lg text-gray-600">
              Transparent pricing in 3 simple steps - no surprises!
            </p>
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`flex items-center ${i < 3 ? 'flex-1' : ''}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      step >= i
                        ? 'bg-sunny-yellow text-charcoal'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {step > i ? '✓' : i}
                  </div>
                  {i < 3 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        step > i ? 'bg-sunny-yellow' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="animate-fade-in">
                <h3 className="text-xl font-bold mb-6">What service do you need?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {serviceTypes.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        setServiceType(service.id)
                        setStep(2)
                      }}
                      className="p-4 border-2 border-gray-200 rounded-lg hover:border-sunny-yellow hover:bg-sunny-yellow/5 transition-all duration-200 text-left"
                    >
                      <div className="font-semibold">{service.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in">
                <h3 className="text-xl font-bold mb-6">What type of garage door?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {doorTypes.map((door) => (
                    <button
                      key={door.id}
                      onClick={() => {
                        setDoorType(door.id)
                        setStep(3)
                      }}
                      className="p-4 border-2 border-gray-200 rounded-lg hover:border-sunny-yellow hover:bg-sunny-yellow/5 transition-all duration-200"
                    >
                      <div className="font-semibold">{door.name}</div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="mt-4 text-sm text-gray-500 hover:text-gray-700"
                >
                  ← Back
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in">
                <h3 className="text-xl font-bold mb-6">Tell us more & get your quote</h3>
                <div className="space-y-4">
                  <textarea
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    placeholder="Describe your garage door issue (optional)..."
                    className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-sunny-yellow focus:outline-none resize-none"
                    rows={3}
                  />
                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-sunny-yellow focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-sunny-yellow focus:outline-none"
                  />
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    placeholder="Email (optional)"
                    className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-sunny-yellow focus:outline-none"
                  />
                </div>
                <div className="mt-6 flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="btn-primary flex-1"
                    disabled={!contact.name || !contact.phone}
                  >
                    Get My Quote
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-fade-in text-center">
                <div className="mb-8">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold mb-4">Thank You, {contact.name}!</h3>
                  <p className="text-lg text-gray-600 mb-2">
                    Your quote request has been received.
                  </p>
                  <p className="text-gray-600">
                    One of our experts will call you within 30 minutes with your personalized quote.
                  </p>
                </div>

                <div className="bg-sky-blue/10 rounded-lg p-6 mb-8">
                  <p className="font-semibold mb-2">What happens next?</p>
                  <ul className="text-left text-sm text-gray-600 space-y-2">
                    <li>• We'll review your request and calculate a fair quote</li>
                    <li>• A technician will call to discuss your specific needs</li>
                    <li>• We can often provide same-day service</li>
                    <li>• No obligation - just honest advice</li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a href="tel:801-555-0123" className="btn-emergency">
                    📞 Call Now for Faster Service
                  </a>
                  <button
                    onClick={resetCalculator}
                    className="btn-secondary"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}