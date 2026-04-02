'use client'

import { MessageCircle } from 'lucide-react'

interface ComboCardProps {
  title: string
  description: string
  price: string
  image: string
  items: string[]
  popular?: boolean
}

export default function ComboCard({ title, description, price, image, items, popular = false }: ComboCardProps) {
  const handleOrder = () => {
    const message = encodeURIComponent(`Hi! I want to order the ${title} combo from SnackSter 🍻`)
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  return (
    <div className="card relative group">
      {popular && (
        <div className="absolute -top-3 -right-3 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          🔥 Popular
        </div>
      )}
      
      <div className="relative overflow-hidden rounded-lg mb-4">
        <div className="w-full h-48 bg-gradient-to-br from-yellow-400/20 to-red-500/20 flex items-center justify-center">
          <span className="text-6xl">{image}</span>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-yellow-400 mb-2">Includes:</h4>
        <ul className="text-sm text-gray-300 space-y-1">
          {items.map((item, index) => (
            <li key={index} className="flex items-center">
              <span className="text-yellow-400 mr-2">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl font-bold text-yellow-400">{price}</span>
        <span className="text-sm text-gray-400">30 mins delivery</span>
      </div>
      
      <button
        onClick={handleOrder}
        className="w-full btn-primary flex items-center justify-center space-x-2"
      >
        <MessageCircle size={20} />
        <span>Order Now</span>
      </button>
    </div>
  )
} 