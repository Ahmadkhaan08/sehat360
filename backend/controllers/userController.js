import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
import {v2 as cloudinary} from "cloudinary"
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js"

// API to register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // check missing details
    if (!name || !email || !password) {
      return res.json({ success: true, message: "Missing Details!" });
    }
    // validate email
    if (!validator.isEmail(email)) {
      return res.json({ success: true, message: "Please Enter Valid Email!" });
    }
    // check strong password
    if (password.length < 8) {
      return res.json({
        success: true,
        message: "Please Enter Strong Password!",
      });
    }
    // hashed Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
    };
    const newUser = new userModel(userData);
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exists!" });
    }
    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) {
      return res.json({ success: false, message: "Invalid Credentials!" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// API to get user profile data
export const getProfileData = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await userModel.findById(userId).select("-password");

    res.json({ success: true, userData });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};
// API to update user profile data
export const updateProfile = async (req, res) => {
  try {
    const { userId, name, address, phone, dob, gender } = req.body;
    const imageFile = req.file;
    if (!name || !address || !phone || !dob || !gender) {
        res.json({success:false,message:"Missing Details!"})
    }
    await userModel.findByIdAndUpdate(userId,{name, address:JSON.parse(address), phone, dob, gender })
    if(imageFile){
        // upload image to cloudinary
        const ImageUpload =await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
        const imageURL=ImageUpload.secure_url
        await userModel.findByIdAndUpdate(userId,{image:imageURL})
    }
    res.json({success:true,message:"Profile Updated Successfully!"})
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};



// API to book appointment 
export const bookAppointment = async (req, res) => {

    try {

        const { userId, docId, slotDate, slotTime } = req.body
        const docData = await doctorModel.findById(docId).select("-password")

        if (!docData.available) {
            return res.json({ success: false, message: 'Doctor Not Available' })
        }

        let slots_booked = docData.slots_booked

        // checking for slot availablity 
        if (slots_booked[slotDate]) {
            if (slots_booked[slotDate].includes(slotTime)) {
                return res.json({ success: false, message: 'Slot Not Available' })
            }
            else {
                slots_booked[slotDate].push(slotTime)
            }
        } else {
            slots_booked[slotDate] = []
            slots_booked[slotDate].push(slotTime)
        }

        const userData = await userModel.findById(userId).select("-password")

        delete docData.slots_booked

        const appointmentData = {
            userId,
            doctorId:docId,
            userData,
            docData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }

        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()

        // save new slots data in docData
        await doctorModel.findByIdAndUpdate(docId, { slots_booked })

        res.json({ success: true, message: 'Appointment Booked' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API to get appointment data
export const getAppointmentData=async(req,res)=>{
  try {
    const {userId} =req.body
  
    const appointments=await appointmentModel.find({userId})
    res.json({success:true,appointments})
  } catch (error) {
    console.log(error)
        res.json({ success: false, message: error.message })
  }
}

// API to cancel appointment
export const cancelAppointment=async(req,res)=>{
  try {
    const {userId,appointmentId}=req.body
    const appointmentData=await appointmentModel.findById(appointmentId) 
    if(appointmentData.userId!=userId){
      return res.json({success:false,message:"Unauthorized Action!"})
    }   
    await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})

    const {doctorId,slotDate,slotTime}=appointmentData
    const docData=await doctorModel.findById(doctorId)
    let slots_booked=docData.slots_booked
    slots_booked[slotDate]=slots_booked[slotDate].filter(e=>e!==slotTime)

    await doctorModel.findByIdAndUpdate(doctorId,{slots_booked})
    res.json({ success: true, message: 'Appointment Cancelled' })
  } catch (error) {
    console.log(error)
        res.json({ success: false, message: error.message })
  }

}