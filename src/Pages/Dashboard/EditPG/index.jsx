import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import './index.css'

const AMENITIES_OPTIONS = [
  'WiFi',
  'AC',
  'Laundry',
  'Parking',
  'CCTV',
  'Power Backup',
  'Gym',
  'Food'
]

export default function EditPG() {

  const navigate = useNavigate()
  const { id } = useParams()
  const { listings, setListings } = useApp()

  const pg = listings.find(p => p.id === Number(id))

  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [rent, setRent] = useState('')
  const [gender, setGender] = useState('any')
  const [food, setFood] = useState(false)
  const [phone, setPhone] = useState('')
  const [totalBeds, setTotalBeds] = useState('')
  const [description, setDescription] = useState('')
  const [amenities, setAmenities] = useState([])
  const [photoUrl, setPhotoUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (pg) {
      setName(pg.name)
      setArea(pg.area)
      setRent(pg.rent)
      setGender(pg.gender)
      setFood(pg.food)
      setPhone(pg.phone)
      setTotalBeds(pg.totalBeds)
      setDescription(pg.description)
      setAmenities(pg.amenities)
      setPhotoUrl(pg.photos[0])
    }
  }, [pg])

  function handleAmenity(amenity) {
    setAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    setError('')

    if (amenities.length === 0) {
      setError('Please select at least one amenity')
      return
    }

    const updatedListing = {
      ...pg,
      name: name,
      area: area,
      rent: Number(rent),
      gender: gender,
      food: food,
      phone: phone,
      totalBeds: Number(totalBeds),
      description: description,
      amenities: amenities,
      photos: [photoUrl]
    }

    setListings(prev =>
      prev.map(p => p.id === Number(id) ? updatedListing : p)
    )

    navigate('/dashboard')

  }, [name, area, rent, gender, food, phone,
      totalBeds, description, amenities,
      photoUrl, pg, id, setListings, navigate])

  if (!pg) {
    return (
      <div className="editpg-notfound">
        <h2>Listing not found</h2>
        <button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="editpg">

      <button
        className="editpg-back"
        onClick={() => navigate('/dashboard')}
      >
        ← Back to Dashboard
      </button>

      <h2 className="editpg-title">Edit Listing</h2>

      {error && (
        <p className="editpg-error">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="editpg-form">

        <div className="editpg-field">
          <label>PG Name</label>
          <input
            type="text"
            placeholder="eg. Sri Sai PG"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div className="editpg-field">
          <label>Area</label>
          <select
            value={area}
            onChange={e => setArea(e.target.value)}
            required
          >
            <option value="">Select Area</option>
            <option value="Madhapur">Madhapur</option>
            <option value="Gachibowli">Gachibowli</option>
            <option value="Hitech City">Hitech City</option>
            <option value="Kukatpally">Kukatpally</option>
            <option value="Kondapur">Kondapur</option>
            <option value="Begumpet">Begumpet</option>
          </select>
        </div>

        <div className="editpg-row">
          <div className="editpg-field">
            <label>Monthly Rent (₹)</label>
            <input
              type="number"
              placeholder="eg. 6000"
              value={rent}
              onChange={e => setRent(e.target.value)}
              required
            />
          </div>

          <div className="editpg-field">
            <label>Total Beds</label>
            <input
              type="number"
              placeholder="eg. 10"
              value={totalBeds}
              onChange={e => setTotalBeds(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="editpg-row">
          <div className="editpg-field">
            <label>Gender</label>
            <select
              value={gender}
              onChange={e => setGender(e.target.value)}
            >
              <option value="boys">Boys</option>
              <option value="girls">Girls</option>
              <option value="any">Any</option>
            </select>
          </div>

          <div className="editpg-field">
            <label>Food Included</label>
            <select
              value={food}
              onChange={e => setFood(e.target.value === 'true')}
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>
        </div>

        <div className="editpg-field">
          <label>WhatsApp Number</label>
          <input
            type="text"
            placeholder="eg. 9100000001"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="editpg-field">
          <label>Description</label>
          <textarea
            placeholder="Describe your PG..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            rows={4}
          />
        </div>

        <div className="editpg-field">
          <label>Photo URL</label>
          <input
            type="text"
            placeholder="Paste image URL here"
            value={photoUrl}
            onChange={e => setPhotoUrl(e.target.value)}
          />
        </div>

        <div className="editpg-field">
          <label>Amenities</label>
          <div className="editpg-amenities">
            {AMENITIES_OPTIONS.map(amenity => (
              <label
                key={amenity}
                className={`editpg-amenity ${amenities.includes(amenity) ? 'selected' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={amenities.includes(amenity)}
                  onChange={() => handleAmenity(amenity)}
                />
                {amenity}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="editpg-submit"
        >
          Update Listing
        </button>

      </form>

    </div>
  )
}