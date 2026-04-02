'use client'
import { useState, useEffect } from 'react'

const images = [
  '/images/pexels-pavel-danilyuk-8551041.jpg',
  '/images/pexels-pascal-kuffer-190126462-12367135.jpg',
  '/images/pexels-ketut-subiyanto-5055741.jpg',
  '/images/pexels-jeshoots-com-147458-1201996.jpg',
  '/images/about-us/pexels-pavel-danilyuk-8551080.jpg'
]

export default function BackgroundSlider() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      )
    }, 4000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${image})`
          }}
        />
      ))}
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/60 dark:bg-black/60 bg-black/40"></div>
      
      {/* Image Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 border-2 border-white/30 ${
              index === currentImageIndex 
                ? 'bg-yellow-400 scale-125 border-yellow-400 shadow-lg' 
                : 'bg-white/30 hover:bg-white/50 hover:scale-110'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
} 