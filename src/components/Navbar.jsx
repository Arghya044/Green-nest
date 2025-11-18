import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from './AuthProvider'

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext)

  const handleLogout = () => {
    logOut()
  }

  return (
    <nav className="bg-green-50 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-green-700">🌿 GreenNest</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'text-green-700 font-semibold' : 'text-gray-700 hover:text-green-600'
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/plants" 
              className={({ isActive }) => 
                isActive ? 'text-green-700 font-semibold' : 'text-gray-700 hover:text-green-600'
              }
            >
              Plants
            </NavLink>
            <NavLink 
              to="/my-profile" 
              className={({ isActive }) => 
                isActive ? 'text-green-700 font-semibold' : 'text-gray-700 hover:text-green-600'
              }
            >
              My Profile
            </NavLink>
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full ring ring-green-500 ring-offset-2">
                    <img src={user.photoURL || 'https://via.placeholder.com/150'} alt="User" />
                  </div>
                </label>
                <ul tabIndex={0} className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-white rounded-box w-52">
                  <li className="px-4 py-2 font-semibold text-Black-700">{user.displayName || 'User'}</li>
                  <li><Link to="/my-profile">My Profile</Link></li>
                  <li><button onClick={handleLogout}>Logout</button></li>
                </ul>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm btn-success ">Login</Link>
                <Link to="/signup" className="btn btn-sm btn-success">Register</Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
              <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-white rounded-box w-52">
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/plants">Plants</NavLink></li>
                <li><NavLink to="/my-profile">My Profile</NavLink></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar