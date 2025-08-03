'use client'

import { useState, useEffect } from 'react'

export default function EmergencyBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true)
      }
    }, 30000) // Show after 30 seconds

    return () => clearTimeout(timer)
  }, [isDismissed])

  if (!isVisible || isDismissed) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="bg-sunset-orange text-white">
        <div className="container-width py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-2xl animate-pulse">🚨</span>
              <div>
                <p className="font-bold text-lg">Door Won't Open? We're 30 Minutes Away!</p>
                <p className="text-sm opacity-90">24/7 Emergency Service Available</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="tel:801-555-0123"
                className="bg-white text-sunset-orange px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
              >
                📞 Call Now
              </a>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-white/70 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}