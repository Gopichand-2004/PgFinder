import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../Context/AppContext'
import './index.css'

export default function Home() {

  const { filters, setFilters } = useApp()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  function handleSearch() {
    setFilters({
      ...filters,
      area: search
    })
    navigate('/listings')
  }

  return (
    <div className="home">

      <div className="home-hero">

        <div className="home-badge">
          🏠 Hyderabad's trusted PG finder
        </div>

        <h1 className="home-title">
          Find Your Perfect Stay in Hyderabad
        </h1>

        <p className="home-subtitle">
          Browse verified PGs near your college or workplace.
          Connect directly with owners. Zero broker fees.
        </p>

        <div className="home-search">
          <input
            type="text"
            placeholder="Enter area eg. Madhapur, Gachibowli"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>
            Search PGs
          </button>
        </div>

        <div className="home-popular">
          <span className="home-popular-label">Popular areas:</span>
          {['Madhapur', 'Gachibowli', 'Hitech City', 'Kukatpally'].map(area => (
            <span
              key={area}
              className="home-popular-tag"
              onClick={() => {
                setFilters({ ...filters, area })
                navigate('/listings')
              }}
            >
              {area}
            </span>
          ))}
        </div>

      </div>

      <div className="home-stats">
        <div className="home-stat">
          <span className="home-stat-number">50+</span>
          <span className="home-stat-label">PG Listings</span>
        </div>
        <div className="home-stat">
          <span className="home-stat-number">10+</span>
          <span className="home-stat-label">Areas Covered</span>
        </div>
        <div className="home-stat">
          <span className="home-stat-number">100%</span>
          <span className="home-stat-label">Free to Use</span>
        </div>
        <div className="home-stat">
          <span className="home-stat-number">0</span>
          <span className="home-stat-label">Broker Fees</span>
        </div>
      </div>

      <div className="home-features">

        <div className="home-feature">
          <span className="home-feature-icon">🔍</span>
          <h3>Smart Filters</h3>
          <p>Filter by area, rent, gender and food preference</p>
        </div>

        <div className="home-feature">
          <span className="home-feature-icon">📍</span>
          <h3>Exact Location</h3>
          <p>See PG location on map before you visit</p>
        </div>

        <div className="home-feature">
          <span className="home-feature-icon">💬</span>
          <h3>Direct Contact</h3>
          <p>Contact owners directly on WhatsApp</p>
        </div>

        <div className="home-feature">
          <span className="home-feature-icon">📸</span>
          <h3>Real Photos</h3>
          <p>See actual photos and videos of rooms</p>
        </div>

      </div>

    </div>
  )
}