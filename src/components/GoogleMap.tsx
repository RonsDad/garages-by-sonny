'use client'

import { useEffect, useRef } from 'react'

interface GoogleMapProps {
  apiKey: string
  center?: { lat: number; lng: number }
  zoom?: number
  height?: string
  markers?: Array<{
    position: { lat: number; lng: number }
    title: string
    info?: string
  }>
}

const GoogleMap = ({ 
  apiKey, 
  center = { lat: 40.2562943, lng: -111.6902703 }, // Affordable Garage Door Fix location
  zoom = 15,
  height = '400px',
  markers = [{
    position: { lat: 40.2562943, lng: -111.6902703 },
    title: 'Affordable Garage Door Fix',
    info: '1681 North 1820 West, Provo, UT 84604'
  }]
}: GoogleMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const googleMapRef = useRef<google.maps.Map | null>(null)
  const markersRef = useRef<google.maps.Marker[]>([])

  useEffect(() => {
    // Check if Google Maps script is already loaded
    if (window.google && window.google.maps) {
      initializeMap()
      return
    }

    // Load Google Maps script
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`
    script.async = true
    script.defer = true

    // Define the callback function
    window.initMap = initializeMap

    document.head.appendChild(script)

    return () => {
      // Cleanup
      markersRef.current.forEach(marker => marker.setMap(null))
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [apiKey, center, zoom])

  const initializeMap = () => {
    if (!mapRef.current) return

    // Create map instance
    googleMapRef.current = new google.maps.Map(mapRef.current, {
      center,
      zoom,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry.fill',
          stylers: [{ weight: '2.00' }]
        },
        {
          featureType: 'all',
          elementType: 'geometry.stroke',
          stylers: [{ color: '#9c9c9c' }]
        },
        {
          featureType: 'all',
          elementType: 'labels.text',
          stylers: [{ visibility: 'on' }]
        },
        {
          featureType: 'landscape',
          elementType: 'all',
          stylers: [{ color: '#f2f2f2' }]
        },
        {
          featureType: 'poi',
          elementType: 'all',
          stylers: [{ visibility: 'off' }]
        },
        {
          featureType: 'road',
          elementType: 'all',
          stylers: [{ saturation: -100 }, { lightness: 45 }]
        },
        {
          featureType: 'road.highway',
          elementType: 'all',
          stylers: [{ visibility: 'simplified' }]
        },
        {
          featureType: 'road.arterial',
          elementType: 'labels.icon',
          stylers: [{ visibility: 'off' }]
        },
        {
          featureType: 'transit',
          elementType: 'all',
          stylers: [{ visibility: 'off' }]
        },
        {
          featureType: 'water',
          elementType: 'all',
          stylers: [{ color: '#46bcec' }, { visibility: 'on' }]
        }
      ]
    })

    // Add markers
    markers.forEach(markerData => {
      const marker = new google.maps.Marker({
        position: markerData.position,
        map: googleMapRef.current,
        title: markerData.title,
        animation: google.maps.Animation.DROP
      })

      // Add info window if info is provided
      if (markerData.info) {
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px;">
              <h3 style="font-weight: bold; margin-bottom: 5px;">${markerData.title}</h3>
              <p style="margin: 0;">${markerData.info}</p>
              <a href="https://www.google.com/maps/dir/?api=1&destination=${markerData.position.lat},${markerData.position.lng}" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 style="color: #3B82F6; text-decoration: none; font-weight: 500; display: inline-block; margin-top: 8px;">
                Get Directions →
              </a>
            </div>
          `
        })

        marker.addListener('click', () => {
          infoWindow.open(googleMapRef.current!, marker)
        })

        // Open info window by default
        infoWindow.open(googleMapRef.current!, marker)
      }

      markersRef.current.push(marker)
    })
  }

  return (
    <div 
      ref={mapRef} 
      style={{ height, width: '100%' }}
      className="rounded-lg shadow-lg"
    />
  )
}

// Extend the window interface to include our initMap function
declare global {
  interface Window {
    initMap: () => void
  }
}

export default GoogleMap