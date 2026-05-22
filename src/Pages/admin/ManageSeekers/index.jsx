import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { testUsers } from '../../../data/data'
import './index.css'

export default function ManageSeekers() {

  const navigate = useNavigate()
  const [users, setUsers] = useState(testUsers)

  const seekers = useMemo(() => {
    return users.filter(u => u.role === 'seeker')
  }, [users])

  function handleRemove(id) {
    const confirmed = window.confirm(
      'Are you sure you want to remove this seeker?'
    )
    if (confirmed) {
      setUsers(prev => prev.filter(u => u.id !== id))
    }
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

  return (
    <div className="manageseekers">

      <button
        className="manageseekers-back"
        onClick={() => navigate('/admin')}
      >
        ← Back to Admin Panel
      </button>

      <h2 className="manageseekers-title">Manage Seekers</h2>

      <p className="manageseekers-count">
        {seekers.length} seeker{seekers.length !== 1 ? 's' : ''} found
      </p>

      {seekers.length === 0 ? (
        <p className="manageseekers-empty">No seekers found.</p>
      ) : (
        <div className="manageseekers-list">
          {seekers.map(seeker => (
            <div key={seeker.id} className="manageseekers-card">

              <div className="manageseekers-card-left">
                <div className="manageseekers-avatar">
                  {seeker.name.charAt(0)}
                </div>
                <div className="manageseekers-info">
                  <h3>{seeker.name}</h3>
                  <p>{seeker.email}</p>
                </div>
              </div>

              <div className="manageseekers-card-right">
                <span className={`manageseekers-status ${seeker.status}`}>
                  {seeker.status === 'active' ? '🟢 Active' : '🔴 Blocked'}
                </span>

                <div className="manageseekers-actions">
                  {seeker.status === 'active' ? (
                    <button
                      className="manageseekers-btn block"
                      onClick={() => handleBlock(seeker.id)}
                    >
                      Block
                    </button>
                  ) : (
                    <button
                      className="manageseekers-btn unblock"
                      onClick={() => handleUnblock(seeker.id)}
                    >
                      Unblock
                    </button>
                  )}
                  <button
                    className="manageseekers-btn remove"
                    onClick={() => handleRemove(seeker.id)}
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