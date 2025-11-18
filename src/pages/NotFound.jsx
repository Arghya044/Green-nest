import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaSearch } from 'react-icons/fa'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl font-bold text-green-600 mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Page Not Found</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors mr-4"
          >
            <FaHome className="mr-2" />
            Go Home
          </Link>
          <Link
            to="/plants"
            className="inline-flex items-center bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <FaSearch className="mr-2" />
            Browse Plants
          </Link>
        </div>
        
        <div className="mt-12">
          <div className="text-6xl mb-4">🌱</div>
          <p className="text-gray-500">Maybe try growing a plant instead?</p>
        </div>
      </div>
    </div>
  )
}

export default NotFound
