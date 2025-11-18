import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaStar, FaArrowLeft, FaLeaf, FaSun, FaTint, FaSeedling, FaCheck } from 'react-icons/fa'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const PlantDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plant, setPlant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  useEffect(() => {
    fetch('/plants.json')
      .then(res => res.json())
      .then(data => {
        const foundPlant = data.find(p => p.plantId === parseInt(id))
        if (foundPlant) {
          setPlant(foundPlant)
        } else {
          toast.error('Plant not found')
          navigate('/plants')
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching plant:', err)
        toast.error('Error loading plant details')
        setLoading(false)
      })
  }, [id, navigate])

  const handleConsultationSubmit = (e) => {
    e.preventDefault()
    
    if (!consultationForm.name || !consultationForm.email) {
      toast.error('Please fill all')
      return
    }

    // Simulate form submission
    setFormSubmitted(true)
    toast.success('Consultation submitted !')
    
    // Reset form
    setConsultationForm({
      name: '',
      email: '',
     
    })

    // Reset success message after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false)
    }, 3000)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setConsultationForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading plant details...</p>
        </div>
      </div>
    )
  }

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Plant not found</h2>
          <button
            onClick={() => navigate('/plants')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          >
            Back to Plants
          </button>
        </div>
      </div>
    )
  }

  const careLevelColor = {
    'Easy': 'text-green-600 bg-green-100',
    'Medium': 'text-yellow-600 bg-yellow-100',
    'Hard': 'text-red-600 bg-red-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
      
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Plant Image and Basic Info */}
          
          <div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={plant.image}
                alt={plant.plantName}
                className="w-full h-96 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-3xl font-bold text-gray-800">{plant.plantName}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${careLevelColor[plant.careLevel]}`}>
                    {plant.careLevel} Care
                  </span>
                </div>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-semibold">{plant.rating}</span>
                  </div>
                  <span className="text-3xl font-bold text-green-600">${plant.price}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-400 rounded-lg">
                    <p className="text-sm text-white-600">Category</p>
                    <p className="font-semibold text-white-600">{plant.category}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-400 rounded-lg">
                    <p className="text-m text-white-600">Stock</p>
                    <p className="font-semibold">{plant.availableStock} available</p>
                  </div>
                </div>

                <p className="text-green-700 leading-relaxed mb-4">{plant.description}</p>
                
                <div className="text-sm text-gray-500">
                  <p>Provider: <span className="font-medium">{plant.providerName}</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Book a Consultation</h2>
              
              {formSubmitted ? (
                <div className="text-center py-8">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <FaCheck className="text-2xl text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Request Submitted!</h3>
                  
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={consultationForm.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-black-300 rounded-lg  text-black"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={consultationForm.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-black-300 rounded-lg text-black"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                 

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
                  >
                    Book Now
                  </button>
                </form>
              )}
            </div>

          
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlantDetails
