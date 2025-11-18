import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { FaStar, FaLeaf, FaSun, FaTint, FaSeedling } from 'react-icons/fa'
import hero1 from '../assets/1.png'
import hero2 from '../assets/2.png'
import hero3 from '../assets/3.png'

const Home = () => {
  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)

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

  const topRatedPlants = plants
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)

  const careTips = [
    {
      icon: <FaTint className="text-2xl text-blue-500" />,
      title: "Watering",
      description: "Water when the top inch of soil is dry. Overwatering is the most common cause of plant death."
    },
    {
      icon: <FaSun className="text-2xl text-yellow-500" />,
      title: "Light",
      description: "Most indoor plants prefer bright, indirect light. Avoid direct sunlight which can burn leaves."
    },
    {
      icon: <FaSeedling className="text-2xl text-green-500" />,
      title: "Fertilizing",
      description: "Feed your plants monthly during growing season with a balanced liquid fertilizer."
    }
  ]

  const experts = [
    {
      name: "Sarah Johnson",
      specialization: "Tropical Plants",
      image: "https://physicaleducationandwellness.mit.edu/wp-content/uploads/Untitled-1.png",
      experience: "8 years"
    },
    {
      name: "Michael Chen",
      specialization: "Succulents & Cacti",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      experience: "12 years"
    },
    {
      name: "Emma Rodriguez",
      specialization: "Air Purifying Plants",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      experience: "6 years"
    },
    {
      name: "David Kim",
      specialization: "Rare & Exotic Plants",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      experience: "10 years"
    }
  ]

  // heroSlides using local imported images
  const heroSlides = [
    { image: hero1 },
    { image: hero2 },
    { image: hero3 }
  ]

  return (
    <div className="min-h-screen vh-[100] ">
{/* Hero Section with Swiper */}
<section className="relative h-auto md:h-[600px] lg:h-screen overflow-hidden">
  <Swiper
    modules={[Navigation, Pagination, Autoplay]}
    navigation
    pagination={{ clickable: true }}
    autoplay={{ delay: 5000 }}
    className="h-full"
  >
    {heroSlides.map((slide, index) => (
      <SwiperSlide key={index}>
        <div
          className="h-auto md:h-full bg-cover bg-center flex items-center justify-center relative"
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {/* Mobile: Image with natural aspect ratio */}
          <img 
            src={slide.image} 
            alt={slide.title}
            className="w-full h-auto md:hidden object-cover"
          />
          
          <div className="absolute inset-0 bg-transparent"></div>
          <div className="relative z-10 text-center text-white px-4 py-8 md:py-0">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
            <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</section>


      {/* Top Rated Indoor Plants */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Top Rated Indoor Plants
            </h2>
            <p className="text-lg text-gray-600">
              Discover our most loved plants by our community
            </p>
          </div>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading plants...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {topRatedPlants.map(plant => (
                <div key={plant.plantId} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <img 
                    src={plant.image} 
                    alt={plant.plantName}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{plant.plantName}</h3>
                    <p className="text-gray-600 mb-3">{plant.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span className="font-semibold">{plant.rating}</span>
                      </div>
                      <span className="text-2xl font-bold text-green-600">${plant.price}</span>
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
      </section>

      {/* Plant Care Tips */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white-800 mb-4">
              Plant Care Tips
            </h2>
            <p className="text-lg text-white-600">
              Essential tips to keep your plants healthy and thriving
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {careTips.map((tip, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="flex justify-center mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Green Experts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our Green Experts
            </h2>
            <p className="text-lg text-gray-600">
              Our team of plant specialists is here to help you succeed
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {experts.map((expert, index) => (
              <div key={index} className="text-center bg-white rounded-lg shadow-md p-6">
                <img 
                  src={expert.image} 
                  alt={expert.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{expert.name}</h3>
                <p className="text-green-600 font-medium mb-1">{expert.specialization}</p>
                <p className="text-sm text-gray-500">{expert.experience} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plant of the Week */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Plant of the Week</h2>
                <h3 className="text-2xl font-semibold mb-4">Monstera Deliciosa</h3>
                <p className="text-lg mb-6 opacity-90">
                  This stunning tropical beauty is perfect for adding a touch of the jungle to your home. 
                  With its distinctive split leaves and easy-care nature, it's no wonder it's our most popular plant!
                </p>
                <div className="flex items-center mb-6">
                  <FaStar className="text-yellow-400 mr-2" />
                  <span className="text-xl font-semibold">4.9/5</span>
                  <span className="ml-4 text-lg">$45</span>
                </div>
                <Link 
                  to="/plant/2"
                  className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Learn More
                </Link>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&h=400&fit=crop"
                  alt="Monstera Deliciosa"
                  className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
