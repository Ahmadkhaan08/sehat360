import express from "express"
import { bookAppointment , cancelAppointment, getAppointmentData, getProfileData, loginUser, registerUser, updateProfile } from "../controllers/userController.js"
import { authUser } from "../middlewares/authUser.js"
import upload from "../middlewares/multer.js"

const userRouter=express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.get('/get-profile',authUser,getProfileData)
userRouter.post('/update-profile',upload.single('image'),authUser,updateProfile)
userRouter.post('/book-appointment',authUser,bookAppointment)
userRouter.post('/cancel-appointment',authUser,cancelAppointment)
userRouter.get('/appointment-list',authUser,getAppointmentData)

export default userRouter