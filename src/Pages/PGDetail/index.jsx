import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'
import PhotoGallery from '../../components/PhotoGallery'
import VideoGallery from '../../components/VideoGallery'
import './index.css'

export default function PGDetail() {

  const { id } = useParams()
  const navigate = useNavigate()
  const { listings } = useApp()

  const pg = listings.find(p => p.id === Number(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!pg) {
    return (
      <div className="pgdetail-notfound">
        <h2>PG not found</h2>
        <button onClick={() => navigate('/listings')}>
          Back to Listings
        </button>
      </div>
    )
  }

  function handleWhatsApp() {
    window.open(`https://wa.me/91${pg.phone}`, '_blank')
  }

  return (
    <div className="pgdetail">

      <button
        className="pgdetail-back"
        onClick={() => navigate('/listings')}
      >
        ← Back to Listings
      </button>

      <div className="pgdetail-container">

        <div className="pgdetail-left">

          <PhotoGallery photos={pg.photos} />

          <VideoGallery videos={pg.videos || []} />

          <div className="pgdetail-map-placeholder">
            <p>📍 {pg.area}, Hyderabad</p>
            <p className="pgdetail-map-note">
              Map coming soon
            </p>
          </div>

        </div>

        <div className="pgdetail-right">

          <h1 className="pgdetail-name">{pg.name}</h1>

          <p className="pgdetail-area">
            📍 {pg.area}, Hyderabad
          </p>

          <div className="pgdetail-tags">
            <span className={`pgdetail-gender ${pg.gender}`}>
              {pg.gender}
            </span>
            <span className="pgdetail-food">
              {pg.food ? '🍽 Food Included' : '🚫 No Food'}
            </span>
          </div>

          <div className="pgdetail-rent">
            <span className="pgdetail-rent-amount">
              ₹{pg.rent}
            </span>
            <span className="pgdetail-rent-label">
              per month
            </span>
          </div>

          <div className="pgdetail-vacancy">
            <span className={`pgdetail-vacancy-dot ${pg.availableBeds > 0 ? 'available' : 'full'}`}>
            </span>
            <span>
              {pg.availableBeds > 0
                ? `${pg.availableBeds} beds available`
                : 'No beds available'
              }
            </span>
          </div>

          <div className="pgdetail-section">
            <h3>About this PG</h3>
            <p>{pg.description}</p>
          </div>

          <div className="pgdetail-section">
            <h3>Amenities</h3>
            <div className="pgdetail-amenities">
              {pg.amenities.map((amenity, index) => (
                <span key={index} className="pgdetail-amenity">
                  ✓ {amenity}
                </span>
              ))}
            </div>
          </div>

          <button
            className="pgdetail-whatsapp"
            onClick={handleWhatsApp}
          >
            💬 Contact on WhatsApp
          </button>

        </div>

      </div>

    </div>
  )
}