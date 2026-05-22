import { createContext, useContext, useState } from 'react'
import listingsData from '../data/data'

const AppContext = createContext(null)

export default function AppProvider({ children }) {

  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [listings, setListings] = useState(listingsData)
  const [filters, setFilters] = useState({
    area: '',
    gender: '',
    maxRent: ''
  })

  return (
    <AppContext.Provider value={{
      user, setUser,
      role, setRole,
      listings, setListings,
      filters, setFilters
    }}>
      {children}
    </AppContext.Provider>
  )
}
export function useApp() {
  const context = useContext(AppContext)
  if (context === null) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return context
}