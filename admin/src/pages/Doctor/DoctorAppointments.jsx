import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import {assets} from "../../assets/assets_admin/assets"
import { AppContext } from '../../context/AppContext'


const DoctorAppointments = () => {
  const {dToken,appointments,setAppointments,getDoctorAppointments,completeAppointment,cancelAppointment}=useContext(DoctorContext)
  const {calculateAge,slotDateFormat}=useContext(AppContext)

  useEffect(()=>{
    if(dToken){
      getDoctorAppointments()
    }
  },[dToken])
  return (
    <div className='w-full max-w-6xl m-5'>
          <p className='mb-3 text-lg font-medium'>All Appointment</p>
          <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
            <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
               <p>#</p>
              <p>Patient</p>
              <p>Payment</p>
              <p>Age</p>
              <p>Date & Time</p>
              <p>Fees</p>
              <p>Action</p>
            </div>
    {appointments.map((item,index)=>(
      <div className='flex flex-wrap justify-center gap-2 mx-sm:gap-2 sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
        <p className='max-sm:hidden'>{index+1}</p>
        <div className='flex items-center gap-2'>
          <img src={item.userData.image} alt="" className='w-8 rounded-full bg-gray-200' />
        </div>
        <div >
          <p className='text-xs inline border border-primary px-2 rounded-full '>{item.payment?"Online":"CASH"}</p>
        </div>
        <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
        <p >{slotDateFormat(item.slotDate)} {item.slotTime}</p>
        <p>{item.amount} Rs</p>
        
          {
            item.cancelled
            ?<p className='text-red-500 text-sm font-medium'>Cancelled</p>
            :item.isCompleted
            ?<p className='text-green-500 text-sm font-medium'>Completed</p>
            :<div className='flex'>
            <img onClick={()=>cancelAppointment(item._id)} src={assets.cancel_icon} alt="" className='w-10 cursor-pointer' />
            <img onClick={()=>completeAppointment(item._id)} src={assets.tick_icon} alt="" className='w-10 cursor-pointer' />
        </div>
          }
      </div>
    ))}
          </div>
          </div>
  )
}

export default DoctorAppointments