'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from '@/components/Navigation'
import WhatsAppButton from '@/components/WhatsAppButton'
import { liquorData, categories, type LiquorItem } from '@/data/liquorData'
import { Filter, ChevronDown, Star, Wine, Beer, GlassWater } from 'lucide-react'

export default function LiquorPricesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name')
  const [showFilters, setShowFilters] = useState(false)

  // Filter and sort liquor items
  const filteredLiquor = useMemo(() => {
    let filtered = liquorData
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory)
    }
    
    // Sort items
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name':
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
    }
    
    return filtered
  }, [selectedCategory, sortBy])

  const handleWhatsAppOrder = (itemName: string) => {
    const message = encodeURIComponent(`Hi! I want to order ${itemName} from SnackSter 🍻`)
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Whisky':
        return <GlassWater className="w-5 h-5" />
      case 'Beer':
        return <Beer className="w-5 h-5" />
      case 'Wine':
        return <Wine className="w-5 h-5" />
      default:
        return <GlassWater className="w-5 h-5" />
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-50 to-red-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Liquor <span className="text-amber-600">Prices</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our selection of premium liquors and spirits with transparent pricing
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter size={20} />
              <span>Sort</span>
              <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Sort Panel */}
          {showFilters && (
            <div className="pb-4 border-t border-gray-200 pt-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700">Sort By:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Liquor Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredLiquor.length}</span> items
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </p>
          </div>

          {/* Liquor Cards Grid */}
          {filteredLiquor.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {filteredLiquor.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <LiquorCard
                      item={item}
                      onOrder={handleWhatsAppOrder}
                      getCategoryIcon={getCategoryIcon}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍷</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">
                Try adjusting your filters to see more options
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-50 to-red-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Order Your Favorites?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Click the WhatsApp button to place your order and get premium liquor delivered!
          </p>
          <button
            onClick={() => handleWhatsAppOrder('some liquor')}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            🍻 Order on WhatsApp
          </button>
        </div>
      </section>
    </main>
  )
}

// Liquor Card Component with Flip Animation
function LiquorCard({ 
  item, 
  onOrder, 
  getCategoryIcon 
}: { 
  item: LiquorItem; 
  onOrder: (name: string) => void;
  getCategoryIcon: (category: string) => React.ReactNode;
}) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div 
      className="relative h-80 cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Front of Card */}
        <div className="absolute w-full h-full backface-hidden">
          <div className="bg-white border border-gray-200 rounded-lg p-6 h-full shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                {getCategoryIcon(item.category)}
                <span className="text-sm font-medium text-gray-500">{item.category}</span>
              </div>
              {item.popular && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  <Star size={12} className="mr-1" />
                  Popular
                </span>
              )}
            </div>
            
            <div className="text-center flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-gray-600 mb-4">{item.description}</p>
              )}
              <div className="text-4xl mb-4">🍷</div>
              <p className="text-sm text-gray-500">Tap to see price</p>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          <div className="bg-gradient-to-br from-amber-500 to-red-500 rounded-lg p-6 h-full text-white shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                {getCategoryIcon(item.category)}
                <span className="text-sm font-medium text-amber-100">{item.category}</span>
              </div>
              {item.popular && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white/20 text-white">
                  <Star size={12} className="mr-1" />
                  Popular
                </span>
              )}
            </div>
            
            <div className="text-center flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
              <div className="text-3xl font-bold mb-2">₹{item.price}</div>
              <div className="text-sm text-amber-100 mb-4">{item.volume}</div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onOrder(item.name)
                }}
                className="bg-white text-amber-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
} 