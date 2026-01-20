import express from "express"
import { appointmentCancel, appointmentComplete, appointmentsDoctor, dashboardData, doctorList, doctorLogin, doctorProfileData, updateProfileData } from "../controllers/doctorController.js"
import { authDoctor } from "../middlewares/authDoctor.js"

const doctorRouter=express.Router()

doctorRouter.get('/list',doctorList)
doctorRouter.post('/login',doctorLogin)
doctorRouter.get('/appointments',authDoctor,appointmentsDoctor)
doctorRouter.post('/complete-appointment',authDoctor,appointmentComplete)
doctorRouter.post('/cancel-appointment',authDoctor,appointmentCancel)
doctorRouter.get('/dashboard',authDoctor,dashboardData)
doctorRouter.get('/profile',authDoctor,doctorProfileData)
doctorRouter.post('/update-profile',authDoctor,updateProfileData)

export default doctorRouter