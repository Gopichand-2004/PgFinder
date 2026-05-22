import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import './index.css'

export default function DashboardHome() {

  const navigate = useNavigate()
  const { user, listings, setListings } = useApp()

  const myListings = useMemo(() => {
    return listings.filter(pg => pg.ownerId === user?.id)
  }, [listings, user])

  const totalBeds = useMemo(() => {
    return myListings.reduce((sum, pg) => sum + pg.availableBeds, 0)
  }, [myListings])

  const totalViews = useMemo(() => {
    return myListings.reduce((sum, pg) => sum + pg.views, 0)
  }, [myListings])

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this listing?'
    )
    if (confirmed) {
      setListings(prev => prev.filter(pg => pg.id !== id))
    }
  }

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h2 className="dashboard-title">My Dashboard</h2>
        <button
          className="dashboard-add-btn"
          onClick={() => navigate('/dashboard/add-pg')}
        >
          + Add New Listing
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <span className="dashboard-stat-number">
            {myListings.length}
          </span>
          <span className="dashboard-stat-label">
            Total Listings
          </span>
        </div>
        <div className="dashboard-stat">
          <span className="dashboard-stat-number">
            {totalBeds}
          </span>
          <span className="dashboard-stat-label">
            Available Beds
          </span>
        </div>
        <div className="dashboard-stat">
          <span className="dashboard-stat-number">
            {totalViews}
          </span>
          <span className="dashboard-stat-label">
            Total Views
          </span>
        </div>
      </div>

      {myListings.length === 0 ? (
        <div className="dashboard-empty">
          <p>You have no listings yet.</p>
          <button onClick={() => navigate('/dashboard/add-pg')}>
            Add your first listing
          </button>
        </div>
      ) : (
        <div className="dashboard-listings">
          {myListings.map(pg => (
            <div key={pg.id} className="dashboard-card">

              <img
                className="dashboard-card-image"
                src={pg.photos[0]}
                alt={pg.name}
              />

              <div className="dashboard-card-body">

                <div className="dashboard-card-top">
                  <h3>{pg.name}</h3>
                  <span className="dashboard-card-area">
                    {pg.area}
                  </span>
                </div>

                <p className="dashboard-card-rent">
                  ₹{pg.rent} / month
                </p>

                <div className="dashboard-card-meta">
                  <span className={`dashboard-vacancy ${pg.availableBeds > 0 ? 'available' : 'full'}`}>
                    {pg.availableBeds > 0
                      ? `🟢 ${pg.availableBeds} beds available`
                      : '🔴 Full'
                    }
                  </span>
                  <span className="dashboard-views">
                    👁 {pg.views} views
                  </span>
                </div>

              </div>

              <div className="dashboard-card-actions">
                <button
                  className="dashboard-action-btn edit"
                  onClick={() => navigate(`/dashboard/edit-pg/${pg.id}`)}
                >
                  Edit
                </button>
                <button
                  className="dashboard-action-btn vacancy"
                  onClick={() => navigate('/dashboard/vacancies')}
                >
                  Vacancies
                </button>
                <button
                  className="dashboard-action-btn delete"
                  onClick={() => handleDelete(pg.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}