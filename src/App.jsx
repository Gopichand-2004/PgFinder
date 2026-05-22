import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppProvider, { useApp } from './Context/AppContext'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Landing from './Pages/Landing'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Home'
import Listings from './Pages/Listings'
import PGDetail from './Pages/PGDetail'

import DashboardHome from './pages/dashboard/DashboardHome'
import AddPG from './Pages/dashboard/AddPG'
import EditPG from './Pages/dashboard/EditPG'
import Vacancies from './Pages/dashboard/Vacancies'

import AdminHome from './Pages/admin/AdminHome'
import ManageOwners from './Pages/admin/ManageOwners'
import ManageSeekers from './Pages/admin/ManageSeekers'
import ManageListings from './Pages/admin/ManageListings'

import NotFound from './Pages/NotFound'

function AppRoutes() {

  const { user, role } = useApp()

  function getHomeByRole() {
    if (role === 'seeker') return '/home'
    if (role === 'provider') return '/dashboard'
    if (role === 'admin') return '/admin'
    return '/login'
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            user
              ? <Navigate to={getHomeByRole()} />
              : <Landing />
          }
        />

        <Route
          path="/login"
          element={
            user
              ? <Navigate to={getHomeByRole()} />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            user
              ? <Navigate to={getHomeByRole()} />
              : <Register />
          }
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute allowedRole="seeker">
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/listings"
          element={
            <ProtectedRoute allowedRole="seeker">
              <Listings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pg/:id"
          element={
            <ProtectedRoute allowedRole="seeker">
              <PGDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="provider">
              <DashboardHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/add-pg"
          element={
            <ProtectedRoute allowedRole="provider">
              <AddPG />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/edit-pg/:id"
          element={
            <ProtectedRoute allowedRole="provider">
              <EditPG />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/vacancies"
          element={
            <ProtectedRoute allowedRole="provider">
              <Vacancies />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/owners"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageOwners />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/seekers"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageSeekers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/listings"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageListings />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}