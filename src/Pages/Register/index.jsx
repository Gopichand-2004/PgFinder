import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
//import { registerUser } from '../../firebase/auth'
import { useApp } from '../../Context/AppContext'
import './index.css'

export default function Register() {

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const role = searchParams.get('role')
  const { setUser, setRole } = useApp()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    try {
      const user = await registerUser(name, email, password, role)
      setUser(user)
      setRole(role)

      document.cookie = `role=${role}; max-age=${7 * 24 * 60 * 60}; path=/`

      if (role === 'seeker') {
        navigate('/home')
      } else if (role === 'provider') {
        navigate('/dashboard')
      }

    } catch (err) {
      setError(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="register">

      <div className="register-box">

        <h2 className="register-title">
          Create Account
        </h2>

        <p className="register-role">
          Registering as{' '}
          <span>{role === 'seeker' ? '🔍 Room Seeker' : '🏢 Room Provider'}</span>
        </p>

        {error && (
          <p className="register-error">{error}</p>
        )}

        <form onSubmit={handleSubmit}>

          <div className="register-field">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="register-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="register-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="register-field">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="register-btn"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

        </form>

        <p className="register-login">
          Already have an account?{' '}
          <span
            className="register-login-link"
            onClick={() => navigate('/login')}
          >
            Login here
          </span>
        </p>

      </div>

    </div>
  )
}