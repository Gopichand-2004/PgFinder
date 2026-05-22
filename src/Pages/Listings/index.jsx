import { useMemo } from 'react'
import './index.css'
import PGCard from '../../components/PGCard'
import FilterBar from '../../components/FilterBar'
import { useApp } from '../../Context/AppContext'

export default function Listings() {

  const { listings, filters } = useApp()

  const filteredPgs = useMemo(() => {
    return listings.filter(pg => {

      if (filters.area !== '' && pg.area !== filters.area) {
        return false
      }

      if (filters.gender !== '' && pg.gender !== filters.gender) {
        return false
      }

      if (filters.maxRent !== '' && pg.rent > Number(filters.maxRent)) {
        return false
      }

      return true
    })
  }, [listings, filters])

  return (
    <div className="listings">

      <h2 className="listings-title">PGs in Hyderabad</h2>

      <FilterBar />

      {filteredPgs.length === 0 ? (
        <p className="listings-empty">
          No PGs found for selected filters.
        </p>
      ) : (
        <div className="listings-grid">
          {filteredPgs.map(pg => (
            <PGCard key={pg.id} pg={pg} />
          ))}
        </div>
      )}

    </div>
  )
}