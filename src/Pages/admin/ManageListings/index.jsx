import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import './index.css'

export default function ManageListings() {

  const navigate = useNavigate()
  const { listings, setListings } = useApp()

  function handleRemove(id) {
    const confirmed = window.confirm(
      'Are you sure you want to remove this listing?'
    )
    if (confirmed) {
      setListings(prev => prev.filter(pg => pg.id !== id))
    }
  }

  return (
    <div className="managelistings">

      <button
        className="managelistings-back"
        onClick={() => navigate('/admin')}
      >
        ← Back to Admin Panel
      </button>

      <h2 className="managelistings-title">Manage Listings</h2>

      <p className="managelistings-count">
        {listings.length} listing{listings.length !== 1 ? 's' : ''} found
      </p>

      {listings.length === 0 ? (
        <p className="managelistings-empty">
          No listings found.
        </p>
      ) : (
        <div className="managelistings-list">
          {listings.map(pg => (
            <div key={pg.id} className="managelistings-card">

              <img
                src={pg.photos[0]}
                alt={pg.name}
                className="managelistings-image"
              />

              <div className="managelistings-info">
                <h3>{pg.name}</h3>
                <p>{pg.area} · ₹{pg.rent}/month</p>
                <p className="managelistings-meta">
                  {pg.gender} · {pg.food ? 'Food included' : 'No food'}
                </p>
                <span className={`managelistings-vacancy ${pg.availableBeds > 0 ? 'available' : 'full'}`}>
                  {pg.availableBeds > 0
                    ? `🟢 ${pg.availableBeds} beds available`
                    : '🔴 Full'
                  }
                </span>
              </div>

              <button
                className="managelistings-remove"
                onClick={() => handleRemove(pg.id)}
              >
                Remove Listing
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}