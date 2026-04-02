import Navigation from '@/components/Navigation'
import WhatsAppButton from '@/components/WhatsAppButton'
import FreeDeliverySticker from '@/components/FreeDeliverySticker'
import ComboCard from '@/components/ComboCard'
import BackgroundSlider from '@/components/BackgroundSlider'
import { Clock, MapPin, Star, Truck, Zap } from 'lucide-react'

export default function Home() {
  const combos = [
    {
      title: "Party Pack",
      description: "Perfect for group parties and late night cravings",
      price: "₹299",
      image: "🍻",
      items: ["Mixed Chakna (200g)", "2 Sodas", "Ice Cubes", "Paper Plates", "Napkins"],
      popular: true
    },
    {
      title: "Chakna Special",
      description: "Classic chakna combo for the traditional taste",
      price: "₹199",
      image: "🥜",
      items: ["Peanuts (150g)", "Chana Dal (100g)", "1 Soda", "Ice Cubes"],
      popular: false
    },
    {
      title: "Premium Pack",
      description: "Luxury chakna experience with premium snacks",
      price: "₹399",
      image: "🍿",
      items: ["Premium Chakna Mix (300g)", "3 Sodas", "Ice Cubes", "Premium Plates", "Wet Wipes"],
      popular: false
    },
    {
      title: "Quick Bite",
      description: "Light snack for solo cravings",
      price: "₹149",
      image: "🥨",
      items: ["Basic Chakna (100g)", "1 Soda", "Ice Cubes"],
      popular: false
    }
  ]

  const features = [
    {
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
      title: "30 Min Delivery",
      description: "Lightning fast delivery to your doorstep"
    },
    {
      icon: <MapPin className="w-8 h-8 text-yellow-400" />,
      title: "Mohali Wide",
      description: "Serving entire Mohali and surrounding areas"
    },
    {
      icon: <Truck className="w-8 h-8 text-yellow-400" />,
      title: "Free Delivery",
      description: "Free delivery on orders above ₹199"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Late Night",
      description: "Available from 6PM to 12AM daily"
    }
  ]

  const reviews = [
    {
      name: "Rahul S.",
      rating: 5,
      comment: "Best chakna delivery in Mohali! Super fast and fresh snacks. 🍻"
    },
    {
      name: "Priya M.",
      rating: 5,
      comment: "Amazing service! Ordered at 11PM and got delivery in 25 minutes. ⚡"
    },
    {
      name: "Amit K.",
      rating: 5,
      comment: "Perfect for late night parties. Quality snacks and quick delivery! 🎉"
    }
  ]

  return (
    <main className="min-h-screen">
      <Navigation />
      <FreeDeliverySticker />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Background Slider */}
        <BackgroundSlider />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto text-center w-full">
          <div className="mb-8">
            <h1 className="hero-title font-bold mb-6">
              <span className="gradient-text">Bro chakna 30 mins</span>
              <br />
              <span className="text-white dark:text-white text-gray-900">me tera gate pe!</span>
            </h1>
            <p className="text-xl text-white dark:text-gray-300 text-gray-600 mb-8 max-w-3xl mx-auto">
              Late night chakna, soda & ice delivery in Mohali. Perfect for parties, 
              late night cravings, and those moments when you need the perfect snack companion! 🍻
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-primary text-lg px-8 py-4">
                🍻 Order on WhatsApp
              </button>
              <a 
                href="https://maps.google.com/?q=Mohali,Punjab"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-lg px-8 py-4"
              >
                📍 View Location
              </a>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 dark:text-yellow-400 text-yellow-500">500+</div>
              <div className="text-white dark:text-gray-400 text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 dark:text-yellow-400 text-yellow-500">25min</div>
              <div className="text-white dark:text-gray-400 text-gray-600">Avg Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 dark:text-yellow-400 text-yellow-500">4.9★</div>
              <div className="text-white dark:text-gray-400 text-gray-600">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 dark:text-yellow-400 text-yellow-500">24/7</div>
              <div className="text-white dark:text-gray-400 text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Combo Packs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50 dark:bg-gray-900/50 bg-gray-100/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Combo Packs</h2>
            <p className="text-xl text-gray-400">Choose your perfect chakna combo</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {combos.map((combo, index) => (
              <ComboCard key={index} {...combo} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose SnackSter?</h2>
            <p className="text-xl text-gray-400">We make late night snacking easy and delicious</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50 dark:bg-gray-900/50 bg-gray-100/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">3 simple steps to get your chakna</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Choose Your Combo</h3>
              <p className="text-gray-400">Pick from our delicious combo packs or customize your order</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Order on WhatsApp</h3>
              <p className="text-gray-400">Send us a message with your order and delivery address</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Get Delivery</h3>
              <p className="text-gray-400">Enjoy fresh chakna at your doorstep in 30 minutes or less</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 ">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/conatct-us/abstral-official-6pklivY4XWE-unsplash.jpg)'
          }}
        >
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/70 dark:bg-black/70 bg-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-400">Real reviews from real customers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="card bg-black/50 backdrop-blur-sm border border-white/10">
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">{review.comment}</p>
                <p className="text-yellow-400 font-semibold">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-500/10 to-red-500/10 dark:from-yellow-500/10 dark:to-red-500/10 from-yellow-500/20 to-red-500/20">
                  <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white dark:text-white text-gray-900 mb-4">
              Ready for Some Amazing Chakna?
            </h2>
            <p className="text-xl text-gray-300 dark:text-gray-300 text-gray-600 mb-8">
              Don&apos;t wait! Order now and get fresh chakna delivered to your doorstep in 30 minutes.
            </p>
          <button className="btn-primary text-lg px-8 py-4">
            🍻 Order Now on WhatsApp
          </button>
        </div>
      </section>
    </main>
  )
} 