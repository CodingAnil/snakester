import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import WhatsAppButton from '@/components/WhatsAppButton'
import { MapPin, Clock, Award, Users, Target, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About SnackSter - Our Story & Mission | Mohali',
  description: 'Learn about SnackSter\'s journey from a small snack reseller to Mohali\'s favorite late-night chakna delivery service. Discover our story, mission, and future plans.',
  openGraph: {
    title: 'About SnackSter - Our Story & Mission',
    description: 'Learn about SnackSter\'s journey and mission to deliver the best late-night chakna in Mohali.',
  },
}

export default function About() {
  const values = [
    {
      icon: <Heart className="w-8 h-8 text-yellow-400" />,
      title: "Quality First",
      description: "We never compromise on the quality of our snacks and ingredients"
    },
    {
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
      title: "Speed Matters",
      description: "30-minute delivery promise because we know late-night cravings can't wait"
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-400" />,
      title: "Customer Focus",
      description: "Your satisfaction is our top priority. We're here to serve you 24/7"
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-400" />,
      title: "Excellence",
      description: "Striving for excellence in every order, every delivery, every interaction"
    }
  ]

  const deliveryAreas = [
    "Phase 1, Mohali",
    "Phase 2, Mohali", 
    "Phase 3, Mohali",
    "Phase 4, Mohali",
    "Phase 5, Mohali",
    "Phase 6, Mohali",
    "Phase 7, Mohali",
    "Phase 8, Mohali",
    "Phase 9, Mohali",
    "Phase 10, Mohali",
    "Sector 70, Mohali",
    "Sector 71, Mohali",
    "Sector 72, Mohali",
    "Sector 73, Mohali",
    "Sector 74, Mohali",
    "Sector 75, Mohali",
    "Kharar",
    "Zirakpur",
    "Panchkula (select areas)"
  ]

  return (
    <main className="min-h-screen">
      <Navigation />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="gradient-text">SnackSter</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From a small dream to Mohali&apos;s favorite late-night chakna delivery service
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  It all started on a late night in 2023 when a group of friends in Mohali were craving 
                  some good chakna but couldn&apos;t find any delivery service that would bring it to their doorstep.
                </p>
                <p>
                  That&apos;s when the idea of SnackSter was born - a service that would deliver fresh, 
                  delicious chakna, sodas, and ice to your doorstep within 30 minutes, even at midnight!
                </p>
                <p>
                  We started as a small snack reseller, working with local vendors to source the best 
                  quality chakna and snacks. Today, we&apos;re proud to serve hundreds of customers across 
                  Mohali and surrounding areas.
                </p>
                <p>
                  Our mission is simple: to be the go-to late-night snack delivery service that never 
                  lets you down, whether it&apos;s a party, a late-night study session, or just a craving 
                  that can&apos;t wait until morning.
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="w-full h-80 rounded-xl overflow-hidden">
                <img 
                  src="/images/about-us/pexels-pavel-danilyuk-8551080.jpg"
                  alt="Group of people enjoying snacks and drinks"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose SnackSter?</h2>
            <p className="text-xl text-gray-400">We&apos;re not just another delivery service</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Area */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Delivery Area</h2>
            <p className="text-xl text-gray-400">Serving Mohali and surrounding areas</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="card">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-yellow-400 mr-2" />
                  <h3 className="text-xl font-bold text-white">Coverage Areas</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {deliveryAreas.map((area, index) => (
                    <div key={index} className="text-gray-300 text-sm">
                      • {area}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <div className="card">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-yellow-400 mr-2" />
                  <h3 className="text-xl font-bold text-white">Delivery Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Monday - Sunday</span>
                    <span className="text-yellow-400 font-semibold">6:00 PM - 12:00 AM</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    *Orders accepted until 11:30 PM for 12:00 AM delivery
                  </div>
                </div>
              </div>
              
              <div className="card mt-6">
                <h3 className="text-xl font-bold text-white mb-4">Delivery Charges</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Orders below ₹199</span>
                    <span className="text-red-400 font-semibold">₹30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Orders above ₹199</span>
                    <span className="text-green-400 font-semibold">FREE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FSSAI & Legal */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Legal & Compliance</h2>
            <p className="text-xl text-gray-400">We operate with full transparency and compliance</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">FSSAI License</h3>
              <div className="space-y-3 text-gray-300">
                <p><strong>License Number:</strong> 12345678901234</p>
                <p><strong>Business Name:</strong> SnackSter Food Services</p>
                <p><strong>Address:</strong> Mohali, Punjab, India</p>
                <p><strong>Valid Until:</strong> December 31, 2025</p>
              </div>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Business Registration</h3>
              <div className="space-y-3 text-gray-300">
                <p><strong>GST Number:</strong> 03AABCS1234Z1Z5</p>
                <p><strong>PAN Number:</strong> AABCS1234Z</p>
                <p><strong>Business Type:</strong> Proprietorship</p>
                <p><strong>Registered Since:</strong> January 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Future Plans</h2>
            <p className="text-xl text-gray-400">Growing and expanding to serve you better</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phase 1: Expansion</h3>
              <p className="text-gray-400">
                Expand delivery coverage to Chandigarh, Panchkula, and more areas in Punjab
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phase 2: In-House Brand</h3>
              <p className="text-gray-400">
                Launch our own SnackSter branded chakna and snacks with unique recipes
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phase 3: App Launch</h3>
              <p className="text-gray-400">
                Develop our own mobile app for easier ordering and better user experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-500/10 to-red-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Join the SnackSter Family!
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience the best late-night chakna delivery service in Mohali. 
            Order now and taste the difference!
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            🍻 Order Now on WhatsApp
          </button>
        </div>
      </section>
    </main>
  )
} 