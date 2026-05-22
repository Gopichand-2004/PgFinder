import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import './index.css'

const AMENITIES_OPTIONS = [
  'WiFi', 'AC', 'Laundry', 'Parking',
  'CCTV', 'Power Backup', 'Gym', 'Food'
]

export default function AddPG() {

  const navigate = useNavigate()
  const { user, setListings } = useApp()

  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [rent, setRent] = useState('')
  const [gender, setGender] = useState('any')
  const [food, setFood] = useState(false)
  const [phone, setPhone] = useState('')
  const [totalBeds, setTotalBeds] = useState('')
  const [description, setDescription] = useState('')
  const [amenities, setAmenities] = useState([])
  const [photoUrls, setPhotoUrls] = useState([''])
  const [videoUrls, setVideoUrls] = useState([''])
  const [error, setError] = useState('')

  function handleAmenity(amenity) {
    setAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  function handlePhotoChange(index, value) {
    setPhotoUrls(prev => {
      const updated = [...prev]
      updated[index] = value
      return updated
    })
  }

  function addPhotoField() {
    setPhotoUrls(prev => [...prev, ''])
  }

  function removePhotoField(index) {
    setPhotoUrls(prev => prev.filter((_, i) => i !== index))
  }

  function handleVideoChange(index, value) {
    setVideoUrls(prev => {
      const updated = [...prev]
      updated[index] = value
      return updated
    })
  }

  function addVideoField() {
    setVideoUrls(prev => [...prev, ''])
  }

  function removeVideoField(index) {
    setVideoUrls(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    setError('')

    if (amenities.length === 0) {
      setError('Please select at least one amenity')
      return
    }

    const validPhotos = photoUrls.filter(url => url.trim() !== '')
    const validVideos = videoUrls.filter(url => url.trim() !== '')

    if (validPhotos.length === 0) {
      setError('Please add at least one photo URL')
      return
    }

    const newListing = {
      id: Date.now(),
      ownerId: user?.id,
      name: name,
      area: area,
      rent: Number(rent),
      gender: gender,
      food: food,
      phone: phone,
      totalBeds: Number(totalBeds),
      availableBeds: Number(totalBeds),
      description: description,
      amenities: amenities,
      photos: validPhotos,
      videos: validVideos,
      views: 0
    }
    console.log("new listings:",newListing)
    setListings(prev => {
      console.log("prev listings:",prev)
      return [...prev, newListing]
    })
    navigate('/dashboard')

  }, [name, area, rent, gender, food, phone,
      totalBeds, description, amenities,
      photoUrls, videoUrls, user, setListings, navigate])

  return (
    <div className="addpg">

      <button
        className="addpg-back"
        onClick={() => navigate('/dashboard')}
      >
        ← Back to Dashboard
      </button>

      <h2 className="addpg-title">Add New Listing</h2>

      {error && (
        <p className="addpg-error">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="addpg-form">

        <div className="addpg-field">
          <label>PG Name</label>
          <input
            type="text"
            placeholder="eg. Sri Sai PG"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div className="addpg-field">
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

        <div className="addpg-row">
          <div className="addpg-field">
            <label>Monthly Rent (₹)</label>
            <input
              type="number"
              placeholder="eg. 6000"
              value={rent}
              onChange={e => setRent(e.target.value)}
              required
            />
          </div>
          <div className="addpg-field">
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

        <div className="addpg-row">
          <div className="addpg-field">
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
          <div className="addpg-field">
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

        <div className="addpg-field">
          <label>WhatsApp Number</label>
          <input
            type="text"
            placeholder="eg. 9100000001"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="addpg-field">
          <label>Description</label>
          <textarea
            placeholder="Describe your PG..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            rows={4}
          />
        </div>

        <div className="addpg-field">
          <label>Photo URLs</label>
          {photoUrls.map((url, index) => (
            <div key={index} className="addpg-url-row">
              <input
                type="text"
                placeholder={`Photo URL ${index + 1}`}
                value={url}
                onChange={e => handlePhotoChange(index, e.target.value)}
              />
              {photoUrls.length > 1 && (
                <button
                  type="button"
                  className="addpg-remove-btn"
                  onClick={() => removePhotoField(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            className="addpg-add-url-btn"
            onClick={addPhotoField}
          >
            + Add Another Photo
          </button>
        </div>

        <div className="addpg-field">
          <label>Video URLs (optional)</label>
          {videoUrls.map((url, index) => (
            <div key={index} className="addpg-url-row">
              <input
                type="text"
                placeholder={`Video URL ${index + 1}`}
                value={url}
                onChange={e => handleVideoChange(index, e.target.value)}
              />
              {videoUrls.length > 1 && (
                <button
                  type="button"
                  className="addpg-remove-btn"
                  onClick={() => removeVideoField(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            className="addpg-add-url-btn"
            onClick={addVideoField}
          >
            + Add Another Video
          </button>
        </div>

        <div className="addpg-field">
          <label>Amenities</label>
          <div className="addpg-amenities">
            {AMENITIES_OPTIONS.map(amenity => (
              <label
                key={amenity}
                className={`addpg-amenity ${amenities.includes(amenity) ? 'selected' : ''}`}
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

        <button type="submit" className="addpg-submit">
          Add Listing
        </button>

      </form>

    </div>
  )
}