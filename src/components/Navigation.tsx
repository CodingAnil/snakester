'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export default function Navigation() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I want to order some chakna from SnackSter 🍻")
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-gray-800 dark:bg-black/90 dark:border-gray-800 bg-white/90 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl">🍻</div>
            <span className="text-xl font-bold gradient-text">SnackSter</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-colors dark:text-gray-300 dark:hover:text-yellow-400 text-gray-700 hover:text-red-500">
              Home
            </Link>
            <Link href="/snacks" className="text-gray-300 hover:text-yellow-400 transition-colors dark:text-gray-300 dark:hover:text-yellow-400 text-gray-700 hover:text-red-500">
              Snacks
            </Link>
            <Link href="/liquor-prices" className="text-gray-300 hover:text-yellow-400 transition-colors dark:text-gray-300 dark:hover:text-yellow-400 text-gray-700 hover:text-red-500">
              Liquor
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition-colors dark:text-gray-300 dark:hover:text-yellow-400 text-gray-700 hover:text-red-500">
              About
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition-colors dark:text-gray-300 dark:hover:text-yellow-400 text-gray-700 hover:text-red-500">
              Contact
            </Link>
            <button
              onClick={handleWhatsAppClick}
              className="btn-primary flex items-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Order Now</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={handleWhatsAppClick}
              className="btn-primary flex items-center space-x-2"
            >
              <MessageCircle size={18} />
              <span className="text-sm">Order</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
} 