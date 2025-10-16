import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { reg } from '../../api'

const Register = () => {

    // navigator
    const nav = useNavigate()
    const {register,handleSubmit} = useForm()

    const signup = async(data :any) => {
        const result = await reg(data)
        if(result?.status===200 || result?.status===201 ){
            nav('/login')
        }
    }
  return (
    <>
        <div className='flex justify-center align-center min-h-screen m-30'>
            <div className='p-10 bg-white border shadow-md border-grey rounded-xl h-[60%]'>
                <form className='flex flex-col m-6 gap-4' onSubmit={handleSubmit(signup)} noValidate>
                    <div>
                        <p className='text-center font-bold text-2xl'>Register</p>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='name' className='font-bold text-lg w-80'>Name</label>
                        <input id='name' className='border border-gray-600 p-2' {...register('name')}/>
                        <label htmlFor='email' className='font-bold text-lg w-80'>Email</label>
                        <input id='email' className='border border-gray-600 p-2' {...register('email')}/>
                        <label htmlFor='password' className='font-bold text-lg w-80'>Password</label>
                        <input id='password' className='border  border-gray-600 p-2' {...register('password')}/>
                        <label htmlFor='mobile' className='font-bold text-lg w-80'>Mobile</label>
                        <input id='mobile' className='border  border-gray-600 p-2' {...register('mobile')}/>
                    </div>
                    <div className='my-2'>
                        <button className='w-full rounded-lg bg-black p-4 text-white font-bold hover:cursor-pointer'>Sign Up</button>
                    </div>
                    <div className='flex flex-row justify-center gap-2'>
                        <p>Already have an account?</p>
                        <Link to='/login' className='text-blue-600 underline hover:cursor-pointer'>Login</Link>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default Register