import GalleryLinks from '@/components/common/GalleryLinks'
import Header from '@/components/layout/Header'

export default function GalleryShowcase() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-32 pb-8 px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-light">Premium Gallery Showcase</h1>
          <p className="text-gray-600 mt-2">Experience our sophisticated garage door collections</p>
        </div>
      </div>
      
      <main className="py-16">
        <GalleryLinks />
      </main>
      
      <footer className="py-8 px-8 bg-gray-100 text-center text-sm text-gray-600">
        <p>© 2025 Garages by Sonny - Premium Garage Door Solutions</p>
      </footer>
    </div>
  )
}