import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { assets } from '../../assets/assets_admin/assets'
import { AppContext } from '../../context/AppContext'

const DoctorDashboard = () => {
  const {dToken,dashData,setDashData,dashboardData}=useContext(DoctorContext)
  const {slotDateFormat}=useContext(AppContext)

  useEffect(()=>{
    if(dToken){
      dashboardData()
    }
  },[dToken])
  return dashData && (
    <div className="m-5 ">
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
                <img src={assets.earning_icon} alt="" className="w-14" />
                <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.earnings} Rs
              </p>
              <p className="text-gray-400">Earnings</p>
                </div>
              </div>
    
              <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
                <img src={assets.patients_icon} alt="" className="w-14" />
                <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.patients}
              </p>
              <p className="text-gray-400">Patients</p>
                </div>
              </div>
    
              <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
                <img src={assets.appointment_icon} alt="" className="w-10" />
                <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashData.appointments}
              </p>
              <p className="text-gray-400">Appointments</p>
                </div>
              </div>
            </div>
    
    
              <div className="bg-white">
                <div className="flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t border">
                  <img  src={assets.list_icon} alt="" />
                  <p className="font-semibold">Latest Booking</p>
                </div>
              </div>
    
              <div className="pt-4 border border-t-0">
                {dashData.latestAppointments?.slice(0,5)?.map((item,index)=>(
                  <div className="flex items-center gap-3 px-3 py-3 hover:bg-gray-100" key={index}>
                    <img src={item.userData.image} alt=""  className="w-10 rounded-full"/>
                    <div className="flex-1 text-sm">
                      <p className="text-gray-800 font-medium">{item.userData.name}</p>
                      <p className="text-gray-800">{slotDateFormat(item.slotDate)}</p>
                    </div>
                      {item.cancelled
            ?<p className='text-red-500 text-sm font-medium'>Cancelled</p>
            :item.isCompleted
            ?<p className='text-green-500 text-sm font-medium'>Completed</p>
            :<div className='flex'>
            <img onClick={()=>cancelAppointment(item._id)} src={assets.cancel_icon} alt="" className='w-10 cursor-pointer' />
            <img onClick={()=>completeAppointment(item._id)} src={assets.tick_icon} alt="" className='w-10 cursor-pointer' />
        </div>}
                  </div>
                ))}
              </div>
          </div>
  )
}

export default DoctorDashboard