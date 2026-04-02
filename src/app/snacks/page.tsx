'use client'

import { useState, useMemo } from 'react'
import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import WhatsAppButton from '@/components/WhatsAppButton'
import { snacksData, allCategories, type SnackItem } from '@/data/snacksData'
import { Filter, ChevronDown, Star } from 'lucide-react'

export default function SnacksPage() {
  const [selectedType, setSelectedType] = useState<'veg' | 'non-veg'>('veg')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name')
  const [showFilters, setShowFilters] = useState(false)

  // Filter and sort snacks
  const filteredSnacks = useMemo(() => {
    let filtered = snacksData.filter(snack => snack.type === selectedType)
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(snack => snack.category === selectedCategory)
    }
    
    // Sort snacks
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
  }, [selectedType, selectedCategory, sortBy])

  // Group snacks by category
  const groupedSnacks = useMemo(() => {
    const grouped: { [key: string]: SnackItem[] } = {}
    filteredSnacks.forEach(snack => {
      if (!grouped[snack.category]) {
        grouped[snack.category] = []
      }
      grouped[snack.category].push(snack)
    })
    return grouped
  }, [filteredSnacks])

  const handleWhatsAppOrder = (snackName: string) => {
    const message = encodeURIComponent(`Hi! I want to order ${snackName} from SnackSter 🍻`)
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank')
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-red-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-green-600">Snacks</span> Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our wide variety of delicious chakna items - from traditional namkeen to modern snacks
          </p>
        </div>
      </section>

      {/* Toggle Bar */}
      <section className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
            {/* Type Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setSelectedType('veg')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  selectedType === 'veg'
                    ? 'bg-green-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🟢 Veg Snacks
              </button>
              <button
                onClick={() => setSelectedType('non-veg')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  selectedType === 'non-veg'
                    ? 'bg-red-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🔴 Non-Veg Snacks
              </button>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter size={20} />
              <span>Filters</span>
              <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="pb-4 border-t border-gray-200 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="all">All Categories</option>
                    {allCategories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="name">Name (A-Z)</option>
                    <option value="price-low">Price (Low to High)</option>
                    <option value="price-high">Price (High to Low)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Snacks Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredSnacks.length}</span> items
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </p>
          </div>

          {/* Snacks by Category */}
          {Object.keys(groupedSnacks).length > 0 ? (
            <div className="space-y-8">
              {Object.entries(groupedSnacks).map(([category, snacks]) => (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <span className="mr-2">🔸</span>
                    {category}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {snacks.map((snack) => (
                      <SnackCard
                        key={snack.id}
                        snack={snack}
                        onOrder={handleWhatsAppOrder}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No snacks found</h3>
              <p className="text-gray-600">
                Try adjusting your filters to see more options
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-red-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Order Your Favorites?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Click the WhatsApp button to place your order and get fresh snacks delivered in 30 minutes!
          </p>
          <button
            onClick={() => handleWhatsAppOrder('some snacks')}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            🍻 Order on WhatsApp
          </button>
        </div>
      </section>
    </main>
  )
}

// Snack Card Component
function SnackCard({ snack, onOrder }: { snack: SnackItem; onOrder: (name: string) => void }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{snack.name}</h3>
          {snack.description && (
            <p className="text-sm text-gray-600 mb-2">{snack.description}</p>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {snack.popular && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              <Star size={12} className="mr-1" />
              Popular
            </span>
          )}
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            snack.type === 'veg' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {snack.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}
          </span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-900">
          ₹{snack.price}
        </div>
        <button
          onClick={() => onOrder(snack.name)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          Order Now
        </button>
      </div>
    </div>
  )
} 