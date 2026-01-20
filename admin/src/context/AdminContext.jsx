import { createContext, useState } from "react";
import {toast} from "react-toastify"
import axios from "axios"


export const AdminContext=createContext()

const AdminContextProvider=(props)=>{
    const [aToken,setAToken]=useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):"")
    const [doctors,setDoctors]=useState([])
    const [dashData,setDashData]=useState([])
    const [appointments,setAppointments]=useState([])
    const backendUrl=import.meta.env.VITE_BACKEND_URL

    const getAllDoctors=async()=>{
        try {
            const {data}=await axios.post(backendUrl+'/api/admin/all-doctors',{},{headers:{aToken}})
            if(data.success){
                toast.success(data.message)
                setDoctors(data.doctors);
                console.log(data.doctors);
            }else{
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }
     
     const changeAvailability=async(docId)=>{
      try {
        const {data}=await axios.post(backendUrl+'/api/admin/change-availability',{docId},{headers:{aToken}})
        if(data.success){
            toast.success(data.message)
            getAllDoctors()
        }else{
            toast.error(data.message)
        }
      } catch (error) {
        toast.error(error.message)
      }
     }
    //  get all Appointment
    const getAllAppointment=async()=>{
        try {
            const {data}=await axios.get(backendUrl+'/api/admin/appointment',{headers:{aToken}})
            if(data.success){
                setAppointments(data.appointment)
                console.log(data.appointment);
            }else{
            toast.error(data.message)
            }
        } catch (error) {
        toast.error(error.message)
            
        }
    }
    //function to cancel appointment
    const appointmentCancel=async(appointmentId)=>{
        try {
            const {data}=await axios.post(backendUrl+'/api/admin/cancel-appointment',{appointmentId},{headers:{aToken}})
            if(data.success){
                toast.success(data.message)
                getAllAppointment()
            }else{
            toast.error(data.message)
            }
        } catch (error) {
        toast.error(error.message)
            
        }
    }

    // Dashboard Data

    const dashboardData=async()=>{
        try {
            const {data}=await axios.get(backendUrl+'/api/admin/dashboard',{headers:{aToken}})
            if(data.success){
                setDashData(data.dashData)
                console.log(data.dashData)
            }else{
            toast.error(data.message)
            }
        } catch (error) {
        toast.error(error.message)
            
        }
    }
    const value={
        aToken,setAToken,backendUrl,doctors,setDoctors,getAllDoctors,changeAvailability,appointments,setAppointments,getAllAppointment,appointmentCancel,dashData,dashboardData
    }
    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider