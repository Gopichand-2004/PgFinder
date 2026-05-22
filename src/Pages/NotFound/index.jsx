import { useNavigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'
import './index.css'

export default function NotFound() {

  const navigate = useNavigate()
  const { user, role } = useApp()

  function handleGoHome() {
    if (!user) {
      navigate('/')
      return
    }
    if (role === 'seeker') navigate('/home')
    if (role === 'provider') navigate('/dashboard')
    if (role === 'admin') navigate('/admin')
  }

  return (
    <div className="notfound">
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-subtitle">
        The page you are looking for does not exist.
      </p>
      <button
        className="notfound-btn"
        onClick={handleGoHome}
      >
        Go to Home
      </button>
    </div>
  )
}