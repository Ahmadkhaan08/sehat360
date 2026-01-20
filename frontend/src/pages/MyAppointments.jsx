import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const MyAppointments = () => {
    const {backendUrl,token,getDoctors}=useContext(AppContext)
    const [appointments,setAppointments]=useState([])
    const months = [" ", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const slotDateFormat=(slotDate)=>{
      const [day,month,year]=slotDate.split('_')
      return `${day} ${months[Number(month)]} ${year}`
    }
    const getAppointmentData=async()=>{
      try {
        const {data}=await axios.get(backendUrl+'/api/user/appointment-list',{headers:{token}})
        if(data.success){
          setAppointments(data.appointments)
          console.log(data.appointments)
        }else{
          toast.error(data.message)
        }
      } catch (error) {
          toast.error(error.message)
                    
      }
    }

    const cancelAppointment=async(appointmentId)=>{
      try {
        const {data}=await axios.post(backendUrl+'/api/user/cancel-appointment',{appointmentId},{headers:{token}})
        if(data.success){
          toast.success(data.message)
          getAppointmentData()
          getDoctors()
        }else{
          toast.error(data.message)
        }
      } catch (error) {
          toast.error(error.message)
        
      }
    }
    useEffect(()=>{
      if(token){
        getAppointmentData()
      }
    },[token])
  return (
    <div>
      <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>My Appointment</p>
      <div>
        {appointments.map((item,index)=>(
          <div className='grid grid-auto gap-4 sm:flex sm:gap-6 py-4 border-b' key={index}>
            <div><img src={item.docData.image} alt="" /></div>
            <div>
              <p className='text-[#464646] text-base font-semibold'>{item.docData.name}</p>
              <p>{item.docData.speciality}</p>
              <p className='text-[#464646] mt-1 font-semibold'>Address</p>
              <p>{item.docData.address.line1}</p>
              <p>{item.docData.address.line2}</p>
              <p className='mt-1'><span className='flex flex-row text-md text-[#3C3C3C] font-semibold'>Date & Time:</span> {slotDateFormat(item.slotDate)}{' '} || {item.slotTime}</p>
            </div>
            <div></div>
            <div className='flex flex-col gap-2 justify-end text-sm text-center'>
          {!item.cancelled && !item.isCompleted &&  <button className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-[#5f6FFF] hover:text-white transition-all duration-300'>Pay Online</button>}   
           {!item.cancelled &&  !item.isCompleted && <button onClick={()=>cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel Appointment</button> }
          {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment Cancelled</button>}   
        {item.isCompleted && <button className='sm:min-w-48 border py-2 rounded border-green-500 text-green-500'>Appointment Completed</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments