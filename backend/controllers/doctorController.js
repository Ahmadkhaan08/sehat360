import doctorModel from "../models/doctorModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import appointmentModel from "../models/appointmentModel.js"



export const changeAvailability=async(req,res)=>{
    try {
        const {docId}=req.body
    const docData=await doctorModel.findById(docId)
    await doctorModel.findByIdAndUpdate(docId,{available:!docData.available})
    res.json({success:true,message:'Availability Changed Successfully!'})
    } catch (error) {
        res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
    }
}


export const doctorList=async(req,res)=>{
      try {
        const doctors=await doctorModel.find().select(['-password','-email'])
         res.json({success:true,doctors})
      } catch (error) {
         res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
      }
    }

    // API for doctor login
export const doctorLogin=async(req,res)=>{
  try {
    const {email,password}=req.body
    const doctor=await doctorModel.findOne({email})
    if(!doctor){
      return res.json({success:false,message:"Invalid Credentials!"})
    }
    const isMatched=await bcrypt.compare(password,doctor.password)
    if(isMatched){
      const token=jwt.sign({id:doctor._id},process.env.JWT_SECRET)
      res.json({success:true,token})
    }else{
      res.json({success:false,message:"Invalid Credentials!"})
    }
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

// API to get Specific Doctor Appointments 
export const appointmentsDoctor=async(req,res)=>{
  try {
    const {docId}=req.body
    const appointments=await appointmentModel.find({doctorId:docId})
    res.json({success:true,appointments})
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

//API to complete appointment
export const appointmentComplete=async(req,res)=>{
  try {
    const {docId,appointmentId}=req.body
    const appointmentData=await appointmentModel.findById(appointmentId)
    if(appointmentData && appointmentData.doctorId===docId){
      await appointmentModel.findByIdAndUpdate(appointmentId,{isCompleted:true})
      return res.json({success:true,message:"Appointment Completed!"})
    }else{
      return res.json({success:false,message:"Mark Failed!"})
    }
  } catch (error) {
     res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

//API to cancel appointment
export const appointmentCancel=async(req,res)=>{
  try {
    const {docId,appointmentId}=req.body
    const appointmentData=await appointmentModel.findById(appointmentId)
    if(appointmentData && appointmentData.doctorId===docId){
      await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
      return res.json({success:true,message:"Appointment Cancelled!"})
    }else{
      return res.json({success:false,message:"Cancellation Failed!"})
    }
  } catch (error) {
     res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

// API to get dashboard data
export const dashboardData=async(req,res)=>{
  try {
    const {docId}=req.body
    const appointments=await appointmentModel.find({doctorId:docId})

    let earnings=0

    appointments.map((item)=>{
      if(item.isCompleted || item.payment){
        earnings+=item.amount
      }
  })

  let patients=[]

  appointments.map((item)=>{
    if(!patients.includes(item.userId)){
      patients.push(item.userId)
    }
  })

  const dashData={
    earnings,
    appointments:appointments.length,
    patients:patients.length,
    latestAppointments:appointments.reverse().slice(0,5)
  }
  res.json({success:true,dashData})
  } catch (error) {
     res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

// API to get Doctor Profile Data
export const doctorProfileData=async(req,res)=>{
  try {
    const {docId}=req.body
    const profileData=await doctorModel.findById(docId).select('-password')
    res.json({success:true,profileData}) 
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}

// API to update Doctor Profile Data
export const updateProfileData=async(req,res)=>{
  try {
    const {docId,fees,about,address,available}=req.body
    await doctorModel.findByIdAndUpdate(docId,{fees,about,address,available})
    res.json({success:true,message:"Profile Updated Successfully!"})
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal Server Error",
      });
  }
}