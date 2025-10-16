import axios from "axios"
const apiUrl = 'http://localhost:3000/request'

export const login = async(data :any) => {
    const result = await axios.post('http://localhost:3000/user/login',data)
    if(result.status==200 || result.status == 201){
        localStorage.setItem('token',result.data)
        return true
    }
    return false
}

export const reg = (data :any) => {
    return axios.post('http://localhost:3000/user/register',data)
}

// request
export const reqList = async() => {
    try{
        const auth = axios.create({
            baseURL : apiUrl,
            headers : {
                Authorization : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const response = await auth.get('')
        return response
    }
    catch (e : any) {
        return {status : 401};
    }
}

export const createReq = async(data:any) => {
    try{
        const auth = axios.create({
            baseURL : apiUrl,
            headers : {
                Authorization : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const response = await auth.post('',data)
        return response
    }
    catch (e : any) {
        return {status : 401};
    }
}

// all req - manager
export const getAll = async() => {
    try{
        const auth = axios.create({
            baseURL : apiUrl,
            headers : {
                Authorization : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const response = await auth.get('/status')
        return response
    }
    catch (e : any) {
        return {status : 401};
    }
}

export const action = async (id :any,data:any) => {
    try{
        const auth = axios.create({
            baseURL : apiUrl,
            headers : {
                Authorization : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const response = await auth.post(`/action/${id}`,data)
        return response
    }
    catch (e : any) {
        return {status : 401};
    }
}