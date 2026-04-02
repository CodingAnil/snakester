'use client'

import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I want to order some chakna from SnackSter 🍻")
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  return (
    <button
      onClick={handleWhatsAppClick}
      className="whatsapp-btn pulse-glow"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={24} />
    </button>
  )
} 