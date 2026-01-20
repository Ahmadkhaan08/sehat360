import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({docId,speciality}) => {
    const {doctors}=useContext(AppContext)
    const navigate=useNavigate()
    const [relDoc,setRelDoc]=useState([])

    useEffect(()=>{
        if(doctors.length>0 && speciality){
            const doctorData=doctors.filter((doc)=>doc.speciality===speciality && doc._id!==docId)
            setRelDoc(doctorData)
        }
    },[doctors,docId,speciality])
  return (
    <div className='w-full grid grid-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {relDoc.slice(0,5).map((item,index)=>(
            <div className='border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2.5 transition-all duation-500' key={index } onClick={()=>{navigate(`/appointment/${item._id}`); scrollTo(0, 0)}} >
                <img className='bg-[#EAEFFF]' src={item.image} alt="" />
                <div className='p-4'>
                    <div className={`flex  items-center gap-2 text-sm text-center ${item.available ?'text-green-500':'text-gray-500'}`}>
                        <p className={`h-2 w-2 rounded-full  ${item.available ?'bg-green-500':'bg-gray-500'}`}></p>
                        <p>{item.available?"Avaliable":"Not Available"}</p>
                    </div>
                    <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                    <p className='text-[#5C5C5C] text-sm '>{item.speciality}</p>
                </div>
            </div>
        ))}
        </div>
  )
}

export default RelatedDoctors