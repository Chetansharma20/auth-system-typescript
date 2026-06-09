import React from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Profile from './pages/Profile'
import GetUsers from './pages/GetUsers'
import Regsiter from './pages/Regsiter'
import { Route, Routes } from 'react-router-dom'
import Navbar from './pages/Navbar'
import ProtectedRoutes from './routes/ProtectedRoutes'
import AdminRoutes from './routes/AdminRoutes'
import { useAuth } from './context/AuthProvider'

const App = () => {
  const { user } = useAuth();
  return (
    
    <div>
      <Navbar/>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/profile" element={<ProtectedRoutes><Profile /></ProtectedRoutes>} />
  <Route path="/get-users" element={<AdminRoutes user={user}><GetUsers /></AdminRoutes>} />
  <Route path="/register" element={<Regsiter />} />
</Routes>


    </div>
  )
}

export default App