import express from 'express'
import upload from '../middlewares/multer.js'
import { addDoctor, adminDashboard, adminLogin, allDoctors, cancelAppointment, getAppointment } from '../controllers/adminController.js'
import { authAdmin } from '../middlewares/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js'

const adminRouter=express.Router()


adminRouter.post('/add-doctor',authAdmin,upload.single("image"),addDoctor)
adminRouter.post('/login',adminLogin)
adminRouter.post('/all-doctors',authAdmin,allDoctors)
adminRouter.post('/change-availability',authAdmin,changeAvailability)
adminRouter.post('/cancel-appointment',authAdmin,cancelAppointment)
adminRouter.get('/appointment',authAdmin,getAppointment)
adminRouter.get('/dashboard',authAdmin,adminDashboard)


export default adminRouter
