import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import { testUsers } from '../../../data/data'
import './index.css'

export default function AdminHome() {

  const navigate = useNavigate()
  const { listings } = useApp()

  const stats = useMemo(() => {
    const owners = testUsers.filter(u => u.role === 'provider')
    const seekers = testUsers.filter(u => u.role === 'seeker')
    const blocked = testUsers.filter(u => u.status === 'blocked')

    return {
      totalOwners: owners.length,
      totalSeekers: seekers.length,
      totalListings: listings.length,
      blockedOwners: blocked.length
    }
  }, [listings])

  return (
    <div className="adminhome">

      <h2 className="adminhome-title">Admin Panel</h2>
      <p className="adminhome-subtitle">
        Welcome back. Here is your platform overview.
      </p>

      <div className="adminhome-stats">

        <div className="adminhome-stat blue">
          <span className="adminhome-stat-number">
            {stats.totalOwners}
          </span>
          <span className="adminhome-stat-label">
            Total Owners
          </span>
        </div>

        <div className="adminhome-stat green">
          <span className="adminhome-stat-number">
            {stats.totalSeekers}
          </span>
          <span className="adminhome-stat-label">
            Total Seekers
          </span>
        </div>

        <div className="adminhome-stat purple">
          <span className="adminhome-stat-number">
            {stats.totalListings}
          </span>
          <span className="adminhome-stat-label">
            Total Listings
          </span>
        </div>

        <div className="adminhome-stat red">
          <span className="adminhome-stat-number">
            {stats.blockedOwners}
          </span>
          <span className="adminhome-stat-label">
            Blocked Owners
          </span>
        </div>

      </div>

      <h3 className="adminhome-section-title">
        Manage Platform
      </h3>

      <div className="adminhome-cards">

        <div
          className="adminhome-card"
          onClick={() => navigate('/admin/owners')}
        >
          <span className="adminhome-card-icon">🏢</span>
          <h4>Manage Owners</h4>
          <p>View, block and remove property owners</p>
          <span className="adminhome-card-link">
            Go to Owners →
          </span>
        </div>

        <div
          className="adminhome-card"
          onClick={() => navigate('/admin/seekers')}
        >
          <span className="adminhome-card-icon">🔍</span>
          <h4>Manage Seekers</h4>
          <p>View and remove room seekers</p>
          <span className="adminhome-card-link">
            Go to Seekers →
          </span>
        </div>

        <div
          className="adminhome-card"
          onClick={() => navigate('/admin/listings')}
        >
          <span className="adminhome-card-icon">🏠</span>
          <h4>Manage Listings</h4>
          <p>View and remove violating listings</p>
          <span className="adminhome-card-link">
            Go to Listings →
          </span>
        </div>

      </div>

    </div>
  )
}