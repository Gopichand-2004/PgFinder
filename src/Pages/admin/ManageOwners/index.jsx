import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../../Context/AppContext'
import { testUsers } from '../../../data/data'
import './index.css'

export default function ManageOwners() {

  const navigate = useNavigate()
  const { listings } = useApp()

  const [users, setUsers] = useState(testUsers)

  const owners = useMemo(() => {
    return users.filter(u => u.role === 'provider')
  }, [users])

  function getListingCount(ownerId) {
    return listings.filter(pg => pg.ownerId === ownerId).length
  }

  function handleBlock(id) {
    setUsers(prev =>
      prev.map(u =>
        u.id === id ? { ...u, status: 'blocked' } : u
      )
    )
  }

  function handleUnblock(id) {
    setUsers(prev =>
      prev.map(u =>
        u.id === id ? { ...u, status: 'active' } : u
      )
    )
  }

  function handleRemove(id) {
    const confirmed = window.confirm(
      'Are you sure you want to remove this owner?'
    )
    if (confirmed) {
      setUsers(prev => prev.filter(u => u.id !== id))
    }
  }

  return (
    <div className="manageowners">

      <button
        className="manageowners-back"
        onClick={() => navigate('/admin')}
      >
        ← Back to Admin Panel
      </button>

      <h2 className="manageowners-title">Manage Owners</h2>

      <p className="manageowners-count">
        {owners.length} owner{owners.length !== 1 ? 's' : ''} found
      </p>

      {owners.length === 0 ? (
        <p className="manageowners-empty">No owners found.</p>
      ) : (
        <div className="manageowners-list">
          {owners.map(owner => (
            <div key={owner.id} className="manageowners-card">

              <div className="manageowners-card-left">
                <div className="manageowners-avatar">
                  {owner.name.charAt(0)}
                </div>
                <div className="manageowners-info">
                  <h3>{owner.name}</h3>
                  <p>{owner.email}</p>
                  <p className="manageowners-listings">
                    {getListingCount(owner.id)} listings
                  </p>
                </div>
              </div>

              <div className="manageowners-card-right">
                <span className={`manageowners-status ${owner.status}`}>
                  {owner.status === 'active' ? '🟢 Active' : '🔴 Blocked'}
                </span>

                <div className="manageowners-actions">
                  {owner.status === 'active' ? (
                    <button
                      className="manageowners-btn block"
                      onClick={() => handleBlock(owner.id)}
                    >
                      Block
                    </button>
                  ) : (
                    <button
                      className="manageowners-btn unblock"
                      onClick={() => handleUnblock(owner.id)}
                    >
                      Unblock
                    </button>
                  )}
                  <button
                    className="manageowners-btn remove"
                    onClick={() => handleRemove(owner.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}