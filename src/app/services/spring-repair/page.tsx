import Link from 'next/link'
import { AlertTriangle, CheckCircle, Phone, Shield, Clock, Tool } from 'lucide-react'

export const metadata = {
  title: 'Garage Door Spring Repair Utah | Same-Day Service',
  description: 'Expert garage door spring repair services in Salt Lake City, Provo, and throughout Utah. Same-day emergency service for broken springs. Licensed and insured.',
}

export default function SpringRepairPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 to-primary pt-32 pb-20">
        <div className="container">
          <div className="max-w-4xl">
            <h1 className="heading-1 text-white mb-6">
              Utah Garage Door Spring Repair Service
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Professional spring repair and replacement throughout Salt Lake and Utah Counties. 
              Our certified technicians provide safe, reliable solutions for all spring types.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:8017035047" className="btn bg-secondary hover:bg-secondary/90 text-white">
                <Phone className="mr-2" size={20} />
                Call for Emergency Service
              </a>
              <Link href="/contact" className="btn-outline bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-gray-900">
                Schedule Repair
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Section */}
      <section className="bg-red-50 py-8">
        <div className="container">
          <div className="flex items-center space-x-4">
            <AlertTriangle className="text-red-600 flex-shrink-0" size={32} />
            <div>
              <h2 className="font-bold text-lg text-red-900">Safety Warning</h2>
              <p className="text-red-700">
                Garage door springs are under extreme tension and can cause serious injury. 
                Always contact professionals for spring repairs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="heading-2 mb-6">
                Expert Spring Repair for All Garage Door Types
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Spring failures are the most frequent garage door malfunction. When springs break, 
                your door becomes inoperable and potentially dangerous. Our experienced technicians 
                diagnose and resolve spring issues efficiently, restoring safe operation to your garage door.
              </p>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-3">Types of Springs We Service</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={20} />
                      <span><strong>Torsion Springs:</strong> Located above the door, providing balanced lifting power</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={20} />
                      <span><strong>Extension Springs:</strong> Mounted alongside the tracks, common in residential doors</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={20} />
                      <span><strong>TorqueMaster Springs:</strong> Enclosed spring systems for enhanced safety</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3">Signs You Need Spring Repair</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Door won't open or struggles to lift
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Loud bang or snap heard from garage
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Visible gap or separation in spring coils
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Door closes too quickly or unevenly
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Cables appear loose or damaged
                    </li>
                  </ul>
                </div>
              </div>

              <Link href="/contact" className="btn-primary">
                Get Free Spring Repair Quote
              </Link>
            </div>

            <div>
              <div className="card p-8 mb-6">
                <h3 className="text-2xl font-bold mb-6">Our Spring Repair Process</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-lg mr-4">
                      <Tool className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">1. Safety Inspection</h4>
                      <p className="text-gray-600">Complete assessment of door system and spring condition</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-lg mr-4">
                      <Tool className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">2. Spring Identification</h4>
                      <p className="text-gray-600">Determine exact spring specifications for proper replacement</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-lg mr-4">
                      <Tool className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">3. Professional Installation</h4>
                      <p className="text-gray-600">Precise installation with proper tension adjustment</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-2 rounded-lg mr-4">
                      <Tool className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">4. System Testing</h4>
                      <p className="text-gray-600">Complete operation check and balance adjustment</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Why Choose Our Spring Repair Service?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Clock className="text-primary mr-2" size={20} />
                    <span className="text-sm">Same-day service</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="text-primary mr-2" size={20} />
                    <span className="text-sm">Warranty included</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-primary mr-2" size={20} />
                    <span className="text-sm">Licensed technicians</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-primary mr-2" size={20} />
                    <span className="text-sm">24/7 emergency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="heading-2 mb-6">
              Emergency Spring Repair Available 24/7
            </h2>
            <p className="text-xl mb-8">
              Don't let a broken spring leave you stranded. Our emergency technicians 
              are ready to help anytime, day or night.
            </p>
            <a href="tel:8017035047" className="btn bg-white text-primary hover:bg-gray-100">
              <Phone className="mr-2" size={20} />
              Call Now: (801) 703-5047
            </a>
          </div>
        </div>
      </section>
    </>
  )
}