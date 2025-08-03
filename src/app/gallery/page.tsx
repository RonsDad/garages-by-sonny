'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Gallery() {
  const router = useRouter()
  
  useEffect(() => {
    // Redirect to the door styles gallery by default
    router.push('/garage-door-styles')
  }, [router])
  
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Redirecting to gallery...</p>
      </div>
    </div>
  )
}