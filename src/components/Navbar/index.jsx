import { useNavigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'
import './index.css'

export default function Navbar() {

  const navigate = useNavigate()
  const { user, role, setUser, setRole } = useApp()

  function handleLogout() {
    setUser(null)
    setRole(null)
    document.cookie = 'role=; max-age=0; path=/'
    document.cookie = 'userName=; max-age=0; path=/'
    navigate('/login')
  }

  return (
    <nav className="navbar">

      <div
        className="navbar-logo"
        onClick={() => navigate('/')}
      >
        🏠 NestFinder
      </div>

      <div className="navbar-links">

        {!user && (
          <button
            className="navbar-btn login"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        )}

        {role === 'seeker' && (
          <>
            <span
              className="navbar-link"
              onClick={() => navigate('/home')}
            >
              Home
            </span>
            <span
              className="navbar-link"
              onClick={() => navigate('/listings')}
            >
              Browse PGs
            </span>
            <span className="navbar-user">
              Hi {user?.name}
            </span>
            <button
              className="navbar-btn logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

        {role === 'provider' && (
          <>
            <span
              className="navbar-link"
              onClick={() => navigate('/dashboard')}
            >
              Dashboard
            </span>
            <span
              className="navbar-link"
              onClick={() => navigate('/dashboard/add-pg')}
            >
              Add Listing
            </span>
            <span className="navbar-user">
              Hi {user?.name}
            </span>
            <button
              className="navbar-btn logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

        {role === 'admin' && (
          <>
            <span
              className="navbar-link"
              onClick={() => navigate('/admin')}
            >
              Admin Panel
            </span>
            <span
              className="navbar-link"
              onClick={() => navigate('/admin/owners')}
            >
              Owners
            </span>
            <span
              className="navbar-link"
              onClick={() => navigate('/admin/seekers')}
            >
              Seekers
            </span>
            <span
              className="navbar-link"
              onClick={() => navigate('/admin/listings')}
            >
              Listings
            </span>
            <span className="navbar-user">
              Hi {user?.name}
            </span>
            <button
              className="navbar-btn logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  )
}