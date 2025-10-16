import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useEffect, useState } from "react";

const Role = createContext({})

export const RoleProvider = ({children}) => {
    const [role,setRole] = useState()
    const [loading,setLoading] = useState(true)

    useEffect(() => {
        getRole()
    },[])

    const getRole =() => {
        const token = localStorage.getItem('token')
        if(token){
            const user=jwtDecode(token)
            setRole(user.role)
        }
        setLoading(false)
    }

    return (
        <Role.Provider value={{role,loading}}>
            {children}
        </Role.Provider>
    )
}

export const useAuth = () =>useContext(Role)