import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AuthPage = () => {
    const isLogged = localStorage.getItem('token')
  return (
    isLogged ? <Navigate to='/request' /> : <Outlet/>
  )
}

export default AuthPage