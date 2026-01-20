import React, { useContext, useState } from 'react'
import { AdminContext } from '../context/AdminContext'
import axios from "axios"
import { toast } from 'react-toastify'
import { DoctorContext } from '../context/DoctorContext'
import {useNavigate} from "react-router-dom"

const Login = () => {
  const [state,setState]=useState('Admin')
  const [email,setEmail]=useState('')
  const navigate=useNavigate()
  const [password,setPassword]=useState('')
   const {setAToken,backendUrl}=useContext(AdminContext)
   const {setDToken}=useContext(DoctorContext)

   const onSubmitHandler=async(e)=>{
    e.preventDefault()
    if(state==='Admin'){
      const {data}=await axios.post(backendUrl +'/api/admin/login',{email,password})
      if(data.success){
        setAToken(data.token)
        localStorage.setItem('aToken',data.token)
        navigate('/admin-dashboard')
      }else{
        toast.error(data.message)
      }
    }else{
      const {data}=await axios.post(backendUrl +'/api/doctor/login',{email,password})
      if(data.success){
        setDToken(data.token)
        localStorage.setItem('dToken',data.token)
        navigate('/doctor-dashboard')
      }else{
        toast.error(data.message)
      }
    }

   }
  return (
    <form  onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center ' >
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 rounded-xl text-sm shadow-lg text-[#5E5E5E]'>
        <p className='text-2xl font-semibold m-auto '><span className='text-[#5f6FFF]'>{state}</span> Login</p>
        <div className='w-full'>
          <p>Email</p>
          <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' />
        </div>
         <div className='w-full'>
          <p>Password</p>
          <input type="password" onChange={(e)=>setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' />
        </div>
        <button className='bg-[#5f6FFF] text-white w-full py-2 rounded-md text-base'>Login</button>
          {
          state==="Admin"
          ?<p>Doctor Login?<span onClick={()=>setState('Dcotor')} className='text-[#5f6FFF] underline cursor-pointer'>Click Here</span></p>
          :<p>Admin Login?<span onClick={()=>setState('Admin')} className='text-[#5f6FFF] underline cursor-pointer'>Click Here</span></p>
          }
          
      </div>

    </form>
  )
}

export default Login