import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { BiPlusCircle } from 'react-icons/bi'
import { createReq, reqList } from '../../api'
import { useNavigate } from 'react-router-dom'

const Request = () => {
    const [list,setList] = useState([])
    const [modalOpen,setModalOpen] = useState(false)

    useEffect(() => {
        fetch()
    },[])

    const nav = useNavigate()

    // fetch list
    const fetch = async() => {
        try{
            const result = await reqList()
            if(result.status == 200 || result.status == 201){
                setList(result.data)
            }
        }
        catch(e){
            console.log(e)
        }
    }

    //open modal
    const form =() => {
        setModalOpen(true)
    }

    const {register,handleSubmit,setValue,formState:{errors}} = useForm()

    const request =async(data :any)=>{
        try{
            const result = await createReq(data)
            if(result.status == 200 || result.status == 201){
                setModalOpen(false)
                setValue('from_date',null)
                setValue('to_date',null)
                setValue('reason',null)
                setValue('type',null)
                fetch()
            }
        }
        catch(e){
            console.log(e)
        }
    }
    // logout
    const logout = () => {
        localStorage.removeItem('token')
        nav('/login')
    }

  return (
    <>
        <div className='m-20 flex flex-col'>
            <button className='font-semibold text-sm bg-black text-white px-4 py-2 rounded-lg hover:cursor-pointer w-[100px] ml-auto mx-20' onClick={()=>logout()}>Logout</button>
            {/* head */}
            <div className='p-5 w-full text-center'>
                <p className='font-bold text-2xl'>Leave Requests</p>
            </div>
            {/* new request button */}
                {
                    list.length > 0 && 
                    <div className='p-4 flex justify-end text-white mx-20'>
                        <button className='font-semibold bg-black px-4 py-2 rounded-lg hover:cursor-pointer flex items-center gap-2' onClick={()=>form()}> 
                            <p><BiPlusCircle className='size-4'/></p>
                            <p>Request Leave</p>
                        </button>
                    </div>
                }
            {/* content */}
            <div className='mx-20 grid grid-cols-3 flex justify-between bg-gray-300 rounded-lg'>
                {/* requested */}
                <div>
                    <p className='text-lg text-center bg-black text-white p-4'>Requested</p>
                    <div>
                        {list.length > 0 &&
                            <>
                                {list.map((item) => (
                                    item.status == 'requested' && 
                                    <div className='flex flex-col gap-2 m-4 p-4 bg-white rounded-lg hover:-translate-y-1 hover:shadow-2xl transition duration-300' key={item._id}>
                                        <p className='font-bold text-lg'>{item.reason}</p>
                                        <div className='flex gap-2'>
                                            <p className="text-lg">
                                                {new Date(item.from_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                })}
                                            </p>

                                            {item.from_date !== item.to_date && (
                                                <p className="text-lg">
                                                    <span>- </span>
                                                {new Date(item.to_date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                })}
                                                </p>
                                            )}
                                        </div>
                                        <p className='text-blue-500 font-semibold'>{item.type}</p>
                                    </div>
                                ))}
                            </>
                        }
                    </div>
                </div>
                {/* approved */}
                <div>
                    <p className='text-lg text-center bg-black text-white p-4'>Approved</p>
                    {list.length ==0 && 
                        <div className='p-4 my-10 flex justify-center text-white'>
                            <button className='font-semibold bg-black px-4 py-2 rounded-lg hover:cursor-pointer flex items-center gap-2'
                            onClick={()=>form()}> 
                                <p><BiPlusCircle className='size-4'/></p>
                                <p>Request Leave</p>
                            </button>
                        </div>
                    }
                    <div>
                        {list.length > 0 &&
                            <>
                                {list.map((item) => (
                                    item.status == 'approved' && 
                                    <div className='flex flex-col gap-2 m-4 p-4 rounded-lg hover:-translate-y-1 hover:shadow-2xl transition duration-300 bg-green-100' key={item._id}>
                                        <p className='font-bold text-lg'>{item.reason}</p>
                                        <div className='flex gap-2'>
                                            <p className="text-lg">
                                                {new Date(item.from_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                })}
                                            </p>

                                            {item.from_date !== item.to_date && (
                                                <p className="text-lg">
                                                <span>- </span>
                                                {new Date(item.to_date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                })}
                                                </p>
                                            )}
                                        </div>
                                        <p className='text-blue-500 font-semibold'>{item.type}</p>
                                    </div>
                                ))}
                            </>
                        }
                    </div>
                </div>
                {/* rejected */}
                <div>
                    <p className='text-lg text-center bg-black text-white p-4'>Rejected</p>
                    <div>
                        {list.length > 0 &&
                            <>
                                {list.map((item) => (
                                    item.status == 'rejected' && 
                                    <div className='flex flex-col gap-2 m-4 p-4 rounded-lg hover:-translate-y-1 hover:shadow-2xl transition duration-300 bg-red-100' key={item._id}>
                                        <p className='font-bold text-lg'>{item.reason}</p>
                                        <div className='flex gap-2'>
                                            <p className="text-lg">
                                                {new Date(item.from_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                })}
                                            </p>

                                            {item.from_date !== item.to_date && (
                                                <p className="text-lg">
                                                    <span>- </span>
                                                {new Date(item.to_date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                })}
                                                </p>
                                            )}
                                        </div>
                                        <p className='text-blue-500 font-semibold'>{item.type}</p>
                                    </div>
                                ))}
                            </>
                        }
                    </div>
                </div>
            </div>
        </div>
        {/* modal */}
        {
            modalOpen && 
            <div className='inset-0 fixed flex justify-center items-center absolute backdrop-blur-sm'>
                <form className='flex flex-col p-10 bg-white shadow-2xl rounded-lg gap-2 border border-gray-400' onSubmit={handleSubmit(request)}>
                    <p className='font-bold text-xl text-center'>Create Request</p>
                    <label className='font-semibold'>From Date</label>
                    <input type="date" className='bg-white w-[300px] h-[40px] border border-gray-300' {...register('from_date',{
                        required:'Date is required'
                    })
                    }/>
                    {errors.from_date && <p className='text-sm text-red-500'>{errors.from_date.message}</p>}
                    <label className='font-semibold'>To Date</label>
                    <input type="date" className='bg-white  w-[300px] h-[40px] border border-gray-300' {...register('to_date',{
                        required:'Select the same date if request is for a day'
                    })}/>
                    {errors.to_date && <p className='text-sm text-red-500'>{errors.to_date.message}</p>}
                    <label className='font-semibold'>Reason</label>
                    <textarea className='bg-white w-[300px] h-[70px] border border-gray-300  w-[200px] h-[40px]' {...register('reason',{
                        required:'Reason is required'
                    })}/>
                    {errors.reason && <p className='text-sm text-red-500'>{errors.reason.message}</p>}
                    <label className='font-semibold'>Type</label>
                    <select className='bg-white  w-[300px] h-[40px] border border-gray-300  w-[200px] h-[40px] cursor-pointer' {...register('type',{
                        required:'Type is required'
                    })}>
                        <option>Sick</option>
                        <option>Vacation</option>
                        <option>Unpaid</option>
                    </select>
                    {errors.type && <p className='text-sm text-red-500'>{errors.type.message}</p>}
                    {/* action */}
                    <div className='flex gap-3 my-4 justify-center font-semibold'>
                        <button className='border border-gray-400 py-2 px-4 rounded-lg hover:cursor-pointer hover:scale-110 transition duration-300' onClick={()=>setModalOpen(false)}>Cancel</button>
                        <button className='border border-black py-2 px-4 bg-black text-white rounded-lg hover:cursor-pointer hover:scale-110 hover:shadow-xl transition duration-300'>Submit</button>
                    </div>
                </form>
            </div>
        }
    </>
  )
}

export default Request