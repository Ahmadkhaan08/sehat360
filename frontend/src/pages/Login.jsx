import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {useNavigate} from "react-router-dom"

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const {token,setToken,backendUrl}=useContext(AppContext)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate()

  const handleSubmit =async (e) => {
    e.preventDefault();
    if(state==='Sign Up'){
      try {
        const {data}=await axios.post(backendUrl+'/api/user/register',{name,email,password})
        if(data.success){
          localStorage.setItem('token',data.token)
          setToken(data.token)
          toast.success('User Register Successfully!')
          
        }else{
          toast.error(data.message)
        }
      } catch (error) {
          toast.error(error.message)           
      }
    }else{
        try {
        const {data}=await axios.post(backendUrl+'/api/user/login',{email,password})
        if(data.success){
          localStorage.setItem('token',data.token)
          setToken(data.token)
          toast.success('Login Successfully!')
          toast.success('Welcome Back!')
          
        }else{
          toast.error(data.message)
        }
      } catch (error) {
          toast.error(error.message)           
      }
    }
  };
useEffect(()=>{
if(token){
navigate('/')
}
},[token])

  return (
    <form onSubmit={handleSubmit} className="min-h-[80vh] flex items-center ">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
        <p className="text-2xl font-semibold">{state === "Sign Up" ? "Create Account" : "Login"}</p>
        <p>
          Please {state === "Sign Up" ? "Sign Up" : "Login"} to book
          appointment.
        </p>
        {state === "Sign Up" && (
          <div className="w-full">
            <p>Full Name</p>
            <input required className="border border-[#DADADA] rounded w-full p-2 mt-1"
              type="text"
              placeholder="Enter Your Name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input required className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="email"
            placeholder="Enter Your Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="w-full">
          <p>Password</p>
          <input required className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="password"
            placeholder="Enter Your Password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="bg-primary text-white w-full py-2 my-2 rounded-md text-base cursor-pointer">{state === "Sign Up" ? "Create Account" : "Login"}</button>
        {state === "Sign Up" ? (
          <p>
            Already have an Account?{" "}
            <span className="text-[#5f6FFF] underline cursor-pointer" onClick={() => setState("Login")}>Login Here</span>
          </p>
        ) : (
          <p>
            Don't have an Account?{" "}
            <span className="text-[#5f6FFF] underline cursor-pointer" onClick={() => setState("Sign Up")}>Sign Up Here</span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
