import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import WhatsAppButton from '@/components/WhatsAppButton'
import { MapPin, Clock, Phone, Mail, Instagram, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact SnackSter - WhatsApp, Instagram & Location | Mohali',
  description: 'Get in touch with SnackSter for late-night chakna delivery in Mohali. Order via WhatsApp, follow us on Instagram, or visit our location.',
  openGraph: {
    title: 'Contact SnackSter - WhatsApp, Instagram & Location',
    description: 'Contact SnackSter for the best late-night chakna delivery in Mohali.',
  },
}

export default function Contact() {
  const contactMethods = [
    {
      icon: <MessageCircle className="w-6 h-6 text-green-400" />,
      title: "WhatsApp",
      value: "+91 98765 43210",
      description: "Fastest way to order",
      action: "Chat Now",
      link: "https://wa.me/919876543210?text=Hi! I want to order some chakna from SnackSter 🍻"
    },
    {
      icon: <Instagram className="w-6 h-6 text-pink-400" />,
      title: "Instagram",
      value: "@snackster.mohali",
      description: "Follow us for updates",
      action: "Follow",
      link: "https://instagram.com/snackster.mohali"
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-400" />,
      title: "Phone",
      value: "+91 98765 43210",
      description: "Call for bulk orders",
      action: "Call Now",
      link: "tel:+919876543210"
    },
    {
      icon: <Mail className="w-6 h-6 text-yellow-400" />,
      title: "Email",
      value: "hello@snackster.in",
      description: "For business inquiries",
      action: "Email",
      link: "mailto:hello@snackster.in"
    }
  ]

  const businessHours = [
    { day: "Monday", hours: "6:00 PM - 12:00 AM" },
    { day: "Tuesday", hours: "6:00 PM - 12:00 AM" },
    { day: "Wednesday", hours: "6:00 PM - 12:00 AM" },
    { day: "Thursday", hours: "6:00 PM - 12:00 AM" },
    { day: "Friday", hours: "6:00 PM - 12:00 AM" },
    { day: "Saturday", hours: "6:00 PM - 12:00 AM" },
    { day: "Sunday", hours: "6:00 PM - 12:00 AM" }
  ]

  return (
    <main className="min-h-screen">
      <Navigation />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 min-h-[60vh] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/conatct-us/pexels-introspectivedsgn-12805817.jpg)'
          }}
        >
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/60 dark:bg-black/60 bg-black/40"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto text-center w-full">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Contact <span className="gradient-text">SnackSter</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get in touch with us for the best late-night chakna delivery in Mohali
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-400">Choose your preferred way to reach us</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-yellow-400 font-semibold mb-2">{method.value}</p>
                <p className="text-gray-400 text-sm mb-4">{method.description}</p>
                <a
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  {method.action}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Hours & Location */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Business Hours */}
            <div>
              <div className="card">
                <div className="flex items-center mb-6">
                  <Clock className="w-6 h-6 text-yellow-400 mr-2" />
                  <h3 className="text-2xl font-bold text-white">Business Hours</h3>
                </div>
                <div className="space-y-3">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-b-0">
                      <span className="text-gray-300 font-medium">{schedule.day}</span>
                      <span className="text-yellow-400 font-semibold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-yellow-400/10 rounded-lg">
                  <p className="text-yellow-400 text-sm font-semibold">
                    ⚡ Orders accepted until 11:30 PM for 12:00 AM delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div>
              <div className="card">
                <div className="flex items-center mb-6">
                  <MapPin className="w-6 h-6 text-yellow-400 mr-2" />
                  <h3 className="text-2xl font-bold text-white">Our Location</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Main Kitchen</h4>
                    <p className="text-gray-300">
                      Phase 3B2, Industrial Area<br />
                      Mohali, Punjab 160059<br />
                      India
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Delivery Coverage</h4>
                    <p className="text-gray-300">
                      All phases of Mohali, Kharar, Zirakpur, and select areas of Panchkula
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Phase+3B2+Industrial+Area+Mohali+Punjab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full flex items-center justify-center space-x-2"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>View on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Find Us on the Map</h2>
            <p className="text-xl text-gray-400">Visit our kitchen or see our delivery coverage</p>
          </div>
          
          <div className="card p-0 overflow-hidden">
            <div className="w-full h-96 bg-gradient-to-br from-yellow-400/20 to-red-500/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-white text-lg mb-4">Interactive Map Coming Soon</p>
                <a
                  href="https://maps.google.com/?q=Phase+3B2+Industrial+Area+Mohali+Punjab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-400">Everything you need to know about ordering</p>
          </div>
          
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-3">How do I place an order?</h3>
                              <p className="text-gray-300">
                  Simply send us a WhatsApp message with your order details and delivery address. 
                  We&apos;ll confirm your order and deliver within 30 minutes!
                </p>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-3">What are your delivery charges?</h3>
              <p className="text-gray-300">
                Free delivery on orders above ₹199. For orders below ₹199, we charge a nominal 
                delivery fee of ₹30.
              </p>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-3">Do you deliver to my area?</h3>
              <p className="text-gray-300">
                We deliver to all phases of Mohali, Kharar, Zirakpur, and select areas of Panchkula. 
                Contact us to confirm delivery to your specific location.
              </p>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-300">
                We accept cash on delivery, UPI, and digital payments. Payment details will be 
                shared when you place your order.
              </p>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-3">Can I customize my order?</h3>
              <p className="text-gray-300">
                Yes! You can customize your order by adding or removing items. Just let us know 
                your preferences when you message us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-500/10 to-red-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Order?
          </h2>
                      <p className="text-xl text-gray-300 mb-8">
              Don&apos;t wait! Send us a WhatsApp message now and get fresh chakna delivered to your doorstep in 30 minutes.
            </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919876543210?text=Hi! I want to order some chakna from SnackSter 🍻"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-8 py-4"
            >
              🍻 Order on WhatsApp
            </a>
            <a
              href="https://instagram.com/snackster.mohali"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg px-8 py-4"
            >
              📸 Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  )
} 