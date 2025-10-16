import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
    const isLogged = !!localStorage.getItem('token')
  return (
    isLogged ? <Outlet/> : <Navigate to='/login'/>
  )
}

export default ProtectedRoute