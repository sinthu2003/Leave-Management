import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { action, getAll } from '../../api'
import { FaUserCircle } from 'react-icons/fa'
import { toast, ToastContainer } from 'react-toastify'

const ApprovalList = () => {

  const nav = useNavigate()
  const [list,setList] = useState([])

   // logout
    const logout = () => {
        localStorage.removeItem('token')
        nav('/login')
    }

    const fetch = async() => {
      const allReq = await getAll()
      if(allReq.status == 200 || allReq.status == 201){
        setList(allReq.data)
      }
    }

    const approval = async(id:any) => {
        const data={status:'approved'}
        const res = await action(id,data)
        if(res.status ==200 || res.status == 201){
            toast.success('Request Approved')
            fetch()
        }
    }

    const reject = async(id:any) => {
        const data={status:'rejected'}
        const res = await action(id,data)
        if(res.status ==200 || res.status == 201){
            toast.error(('Request Rejected'))
            fetch()
        }
    }

    useEffect(()=> {
      fetch()
    })

  return (
    <>
        <ToastContainer />
      <div className='m-20 flex flex-col'>
            <button className='font-semibold text-sm bg-black text-white px-4 py-2 rounded-lg hover:cursor-pointer w-[100px] ml-auto mx-20' onClick={()=>logout()}>Logout</button>
            {/* head */}
            <div className='p-5 w-full text-center'>
                <p className='font-bold text-2xl'>Pending Approvals</p>
            </div>
            {/* content */}
            <div className='w-2/3 justify-between bg-gray-300 rounded-lg mx-auto'>
                <div>
                  {/* cards */}
                        {list.length > 0 ?
                            <>
                                {list.map((item) => (
                                        <div className='flex gap-2 m-4 p-4 bg-white rounded-lg hover:-translate-y-1 hover:shadow-2xl transition duration-300' key={item._id}>
                                            {/* details */}
                                            <div className='flex flex-col gap-2 w-2/3'>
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
                                            {/* name & actions */}
                                            <div className='flex flex-col w-1/3 gap-6'>
                                                <div className='flex gap-2 justify-end items-center'>
                                                    <FaUserCircle className='size-6'/>
                                                    <p className='text-center font-bold text-lg'>{item.userId.name}</p>
                                                </div>
                                                <div className='flex gap-2 justify-end'>
                                                    <button className='px-4 py-2 bg-green-200 rounded-lg hover:shadow-xl hover:scale-105 transition duration-300 hover:cursor-pointer hover:bg-green-300' onClick={()=>approval(item._id)}>Approve</button>
                                                    <button className='px-4 py-2 bg-red-300 rounded-lg hover:shadow-xl hover:scale-105 transition duration-300 hover:cursor-pointer hover:bg-red-400' onClick={()=>reject(item._id)}>Reject</button>
                                                </div>
                                            </div>
                                        </div>
                                ))}
                            </> :
                            <>
                            <p className='font-semibold text-xl text-center m-20'>No Pending Approval</p>
                            </>
                        }
                </div>
            </div>
        </div>
    </>
  )
}

export default ApprovalList