import { Link } from 'react-router-dom'
import facebook from '../assets/facebook.png'
import instagram from '../assets/instagram.png'
import pinterest from '../assets/pinterest.png'

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white mt-20">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🌿 GreenNest</h3>
            <p className="text-green-200">
              Your companion for indoor plant care and a greener lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-green-200 hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/plants" className="text-green-200 hover:text-white">Plants</Link>
              </li>
              <li>
                <a href="#" className="text-green-200 hover:text-white">About</a>
              </li>
              <li>
                <a href="#" className="text-green-200 hover:text-white">Contact</a>
              </li>
              <li>
                <a href="#" className="text-green-200 hover:text-white">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <img src={instagram} alt="Instagram" className="w-8 h-8 hover:opacity-80 transition" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <img src={facebook} alt="Facebook" className="w-8 h-8 hover:opacity-80 transition" />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                <img src={pinterest} alt="Pinterest" className="w-8 h-8 hover:opacity-80 transition" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-green-700 mt-8 pt-6 text-center">
          <p className="text-green-200">© 2025 GreenNest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
