import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../Context/Role.context"

const token = localStorage.getItem('token')

export const AdminRoute = ({allowedRole}) => {
    const {role,loading} = useAuth()

    if(loading){
        return <div>Loading...</div>
    }

    if (!role) {
        return <Navigate to="/" replace />;
    }

    const result = allowedRole.includes(role)
    return result ? <Outlet/> : <Navigate to='/'/>
}