import { Navigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'

export default function ProtectedRoute({ children, allowedRole }) {

  const { user, role } = useApp()

  if (!user) {
    return <Navigate to="/login" />
  }

  if (role !== allowedRole) {
    if (role === 'seeker') return <Navigate to="/home" />
    if (role === 'provider') return <Navigate to="/dashboard" />
    if (role === 'admin') return <Navigate to="/admin" />
  }

  return children
}