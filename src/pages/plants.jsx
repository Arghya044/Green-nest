import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaStar, FaSearch, FaFilter } from 'react-icons/fa'

const Plants = () => {
  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [sortBy, setSortBy] = useState('rating')

  useEffect(() => {
    fetch('/plants.json')
      .then(res => res.json())
      .then(data => {
        setPlants(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching plants:', err)
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(plants.map(plant => plant.category))]

  // Disabled filtering and sorting functionality — show original plants array
  const filteredAndSortedPlants = plants

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading plants...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Plant Collection
          </h1>
          <p className="text-lg text-gray-600">
            Discover beautiful indoor plants to transform your space
          </p>
        </div>

       

        {/* Plants Grid */}
        {filteredAndSortedPlants.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No plants found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedPlants.map(plant => (
              <div key={plant.plantId} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={plant.image} 
                  alt={plant.plantName}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-green-600 font-medium">{plant.category}</span>
                    <span className="text-sm text-gray-500">{plant.careLevel}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{plant.plantName}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{plant.description}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="font-semibold text-green ">{plant.rating}</span>
                    </div>
                    <span className="text-xl font-bold text-green-600">${plant.price}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span>Stock: {plant.availableStock}</span>
                    <span>by {plant.providerName}</span>
                  </div>
                  
                  <Link 
                    to={`/plant/${plant.plantId}`}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-center block transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Plants
