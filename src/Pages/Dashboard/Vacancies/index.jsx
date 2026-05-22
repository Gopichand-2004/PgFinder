import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import './index.css'

export default function Vacancies() {

  const navigate = useNavigate()
  const { user, listings, setListings } = useApp()

  const myListings = listings.filter(
    pg => pg.ownerId === user?.id
  )

  const handleIncrease = useCallback((id) => {
    setListings(prev =>
      prev.map(pg => {
        if (pg.id === id && pg.availableBeds < pg.totalBeds) {
          return { ...pg, availableBeds: pg.availableBeds + 1 }
        }
        return pg
      })
    )
  }, [setListings])

  const handleDecrease = useCallback((id) => {
    setListings(prev =>
      prev.map(pg => {
        if (pg.id === id && pg.availableBeds > 0) {
          return { ...pg, availableBeds: pg.availableBeds - 1 }
        }
        return pg
      })
    )
  }, [setListings])

  return (
    <div className="vacancies">

      <button
        className="vacancies-back"
        onClick={() => navigate('/dashboard')}
      >
        ← Back to Dashboard
      </button>

      <h2 className="vacancies-title">Manage Vacancies</h2>

      <p className="vacancies-subtitle">
        Update available beds for each listing
      </p>

      <div className="vacancies-list">
        {myListings.map(pg => (
          <div key={pg.id} className="vacancies-card">

            <div className="vacancies-card-left">
              <img
                src={pg.photos[0]}
                alt={pg.name}
                className="vacancies-card-image"
              />
              <div className="vacancies-card-info">
                <h3>{pg.name}</h3>
                <p>{pg.area}</p>
                <p className="vacancies-total">
                  Total beds: {pg.totalBeds}
                </p>
              </div>
            </div>

            <div className="vacancies-card-right">

              <p className="vacancies-label">
                Available Beds
              </p>

              <div className="vacancies-counter">
                <button
                  className="vacancies-btn minus"
                  onClick={() => handleDecrease(pg.id)}
                  disabled={pg.availableBeds === 0}
                >
                  −
                </button>

                <span className={`vacancies-number ${pg.availableBeds === 0 ? 'zero' : ''}`}>
                  {pg.availableBeds}
                </span>

                <button
                  className="vacancies-btn plus"
                  onClick={() => handleIncrease(pg.id)}
                  disabled={pg.availableBeds === pg.totalBeds}
                >
                  +
                </button>
              </div>

              <span className={`vacancies-status ${pg.availableBeds > 0 ? 'available' : 'full'}`}>
                {pg.availableBeds > 0 ? '🟢 Available' : '🔴 Full'}
              </span>

            </div>

          </div>
        ))}
      </div>

    </div>
  )
}