import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'
import { testUsers } from '../../data/data'
import './index.css'

export default function Login() {

  const navigate = useNavigate()
  const { setUser, setRole } = useApp()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const foundUser = testUsers.find(
      u => u.email === email && u.password === password
    )

    if (!foundUser) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }

    setUser(foundUser)
    setRole(foundUser.role)

    document.cookie = `role=${foundUser.role}; max-age=${7 * 24 * 60 * 60}; path=/`
    document.cookie = `userName=${foundUser.name}; max-age=${7 * 24 * 60 * 60}; path=/`

    if (foundUser.role === 'seeker') {
      navigate('/home')
    } else if (foundUser.role === 'provider') {
      navigate('/dashboard')
    } else if (foundUser.role === 'admin') {
      navigate('/admin')
    }

    setLoading(false)
  }

  return (
    <div className="login">

      <div className="login-box">

        <h2 className="login-title">Welcome Back</h2>

        <p className="login-subtitle">
          Login to your NestFinder account
        </p>

        {error && (
          <p className="login-error">{error}</p>
        )}

        <div className="login-test-accounts">
          <p>Test accounts</p>
          <span>seeker@test.com</span>
          <span>provider@test.com</span>
          <span>admin@test.com</span>
          <span>password: 123456</span>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="login-register">
          New to NestFinder?{' '}
          <span
            className="login-register-link"
            onClick={() => navigate('/')}
          >
            Create account
          </span>
        </p>

      </div>

    </div>
  )
}