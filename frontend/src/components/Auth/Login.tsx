import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api'
import { useForm } from 'react-hook-form'
import { useAuth } from '../Context/Role.context'
import { jwtDecode } from 'jwt-decode'
import { useState } from 'react'

const Login = () => {
    const nav = useNavigate()
    const {register,handleSubmit} = useForm()
    const [error,setError] = useState(false)

    const signin = async(data :any) => {
        try{
            const result = await login(data)
            if(result){
                const userRole = localStorage.getItem('token')
                if(userRole){
                    const isAdmin = jwtDecode(userRole).role =='admin'
                    console.log(isAdmin)
                    if(isAdmin){
                        nav('/approval')
                        return
                    }
                }
                nav('/request')
            }
        }
        catch(e){
            setError(true)
        }
    }

  return (
    <>
        <div className='flex justify-center align-center min-h-screen m-30'>
            <div className='p-10 bg-white border shadow-md border-grey rounded-xl h-[60%]'>
                <form onSubmit={handleSubmit(signin)} className='flex flex-col m-6 gap-4' noValidate>
                    <div>
                        <p className='text-center font-bold text-2xl'>Sign in</p>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='email' className='font-bold text-lg w-80'>Email</label>
                        <input id='email' className='border border-gray-600 p-2' {...register('email')} onFocus={()=>setError(false)}/>
                        <label htmlFor='password' className='font-bold text-lg w-80'>Password</label>
                        <input id='password' className='border  border-gray-600 p-2' {...register('password')} onFocus={()=>setError(false)}/>
                        {/* <div className='flex justify-between m-2'>
                            <p>Login with Otp instead?</p>
                            <p className='text-blue-600 underline hover:cursor-pointer'>Click Here</p>
                        </div> */}
                    </div>
                    {error && <p className='font-semibold text-red-500'>Email or Password is incorrect</p>}
                    <div>
                        <button type="submit" className='w-full rounded-lg bg-black p-4 text-white font-bold hover:cursor-pointer'>Login</button>
                    </div>
                    <div className='flex flex-row justify-center gap-2'>
                        <p>Don't have an account?</p>
                        <Link to='/register' className='text-blue-600 underline hover:cursor-pointer'>Register</Link>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default Login