import React, { useState, useContext } from 'react'
import { AuthContext } from '../components/AuthProvider'
import { toast } from 'react-toastify'
import { FaUser, FaEnvelope, FaCamera, FaEdit, FaCheck, FaTimes } from 'react-icons/fa'
import 'react-toastify/dist/ReactToastify.css'


const MyProfile = () => {
  const { user, updateUserProfile } = useContext(AuthContext)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    photoURL: user?.photoURL || ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    
    if (!formData.displayName.trim()) {
      toast.error('Display name is required')
      return
    }

    setLoading(true)
    
    try {
      await updateUserProfile(formData.displayName.trim(), formData.photoURL.trim())
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    } catch (error) {
      console.error('Profile update error:', error)
      toast.error('Failed to update profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      displayName: user?.displayName || '',
      photoURL: user?.photoURL || ''
    })
    setIsEditing(false)
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please log in to view your profile</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-800 px-6 py-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold">My Profile</h1>
                  <p className="text-green-100 mt-1">Manage your account information</p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-black px-4 py-2 rounded-lg flex items-center transition-colors"
                >
                  <FaEdit className="mr-2" />
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>
            </div>

            {/* Profile Content */}
            <div className="p-6">
              {isEditing ? (
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="text-center mb-8">
                    <div className="relative inline-block">
                      <img
                        src={formData.photoURL || user.photoURL || 'https://via.placeholder.com/150'}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                      <div className="absolute bottom-0 right-0 bg-green-600 text-white rounded-full p-2">
                        <FaCamera className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2" />
                      Display Name
                    </label>
                    <input
                      type="text"
                      id="displayName"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter your display name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="photoURL" className="block text-sm font-medium text-gray-700 mb-2">
                      <FaCamera className="inline mr-2" />
                      Photo URL
                    </label>
                    <input
                      type="url"
                      id="photoURL"
                      name="photoURL"
                      value={formData.photoURL}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter photo URL"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Updating...
                        </>
                      ) : (
                        <>
                          <FaCheck className="mr-2" />
                          Save Changes
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 text-Black-700 py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
                    >
                      <FaTimes className="mr-2" />
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Profile Picture and Basic Info */}
                  <div className="text-center">
                    <img
                      src={user.photoURL || 'https://via.placeholder.com/150'}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                    />
                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                      {user.displayName || 'User'}
                    </h2>
                    <p className="text-gray-600">{user.email}</p>
                  </div>

                  {/* Account Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                      Account Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <FaUser className="text-green-600 mr-2" />
                          <span className="font-medium text-gray-700">Display Name</span>
                        </div>
                        <p className="text-gray-600">{user.displayName || 'Not set'}</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <FaEnvelope className="text-green-600 mr-2" />
                          <span className="font-medium text-gray-700">Email</span>
                        </div>
                        <p className="text-gray-600">{user.email}</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <FaCamera className="text-green-600 mr-2" />
                        <span className="font-medium text-gray-700">Profile Photo</span>
                      </div>
                      <p className="text-gray-600">
                        {user.photoURL ? 'Custom photo set' : 'Default photo'}
                      </p>
                    </div>
                  </div>

                  

                  
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile
