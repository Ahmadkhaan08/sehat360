import React, { useContext, useState } from 'react'
import {assets} from "../assets/assets"
import {Link, NavLink, useLocation, useNavigate, useMatch} from "react-router-dom"
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const Navbar = () => {
  const {token,setToken,userData}=useContext(AppContext)
  const navigate=useNavigate()
  const location = useLocation()
  const [showMenu,setShowMenu]=useState(false)

  // Robust check for homepage across different environments (including base subdirectory pathnames or index.html)
  const isHomePage = useMatch('/') || location.pathname === '/' || location.pathname === '/index.html' || location.pathname.endsWith('/sehat360') || location.pathname.endsWith('/sehat360/');

  const logout=()=>{
    if(token){
      localStorage.removeItem('token')
      setToken(false)
      navigate('/login')
      toast.success('Logout Successfully!')
    }
  }
  return (
    <div className='flex justify-between items-center text-sm py-4 mb-5 border-b border-b-gray-400'>
      <Link to='/'>
      <div className='flex items-center '> 
      <img className='w-15 cursor-pointer' src={assets.logo2} alt="" />
      <h1 className='font-bold text-[25px] text-[#5f6FFF] cursor-pointer'>Sehat360</h1>
      </div></Link>
      <ul className='hidden md:flex items-start gap-5 font-medium '>
        <NavLink to='/'>
          <li className='py-1'>HOME</li>
          <hr  className='border-none outline-none h-0.5 bg-primary w-3/5  m-auto hidden' />
        </NavLink >
        <NavLink  to='/doctors'>
          <li className='py-1'>ALL DOCTORS</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink  to='/about'>
          <li className='py-1'>ABOUT</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink  to='/contact'>
          <li className='py-1'>CONTACT</li>
          <hr  className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>
      </ul>

      {/* ✅ Admin Panel Button - show only on home page  */}
        {isHomePage && (
          <button
            onClick={() => window.open('https://sehat360-admin.vercel.app', '_blank')}
            className='bg-primary text-white text-xs px-4 py-2 rounded-full hover:bg-gray-700 hidden md:block'
          >
            Admin Panel
          </button>
        )}
      {
        token && userData?
        <div className='flex items-center gap-2 cursor-pointer group relative'>
          <img className='w-12 rounded-full' src={userData.image} alt="" />
          <img className='w-2.5' src={assets.dropdown_icon} alt="" />
          <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
              <p onClick={()=>navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
              <p onClick={()=>navigate('/my-appointment')} className='hover:text-black cursor-pointer'>My Appointment</p>
              <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
            </div>
          </div>
        </div>:
      <div className='flex items-center gap-4'>
        <button onClick={()=>navigate('/login')} className='bg-primary text-white rounded-full px-8 py-3 font-light hidden md:block cursor-pointer'>Create Account</button>
      </div>
      }
     <img onClick={()=>setShowMenu(true)} src={assets.menu_icon} className='w-6 md:hidden cursor-pointer' alt="" />

     {/* ----Mobile View----- */}

     <div className={`md:hidden ${showMenu?'fixed w-full':'w-0 h-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
      <div className='flex items-center  justify-between py-6 px-5 '>
          <div className='flex items-center '> 
      <img className='w-15 cursor-pointer' src={assets.logo2} alt="" />
      <h1 className='font-bold text-[25px] text-[#5f6FFF] cursor-pointer'>Sehat360</h1>
      </div>
      <img className='w-7 cursor-pointer' onClick={()=>setShowMenu(false)}  src={assets.cross_icon} alt="" />
      </div>
      <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
        <NavLink onClick={()=>setShowMenu(false)} to='/'><p className='px-4 py-2 rounded-lg inline-block'>HOME</p></NavLink>
        <NavLink onClick={()=>setShowMenu(false)} to='/doctors'><p className='px-4 py-2 rounded-lg inline-block'>ALL DOCTORS</p></NavLink>
        <NavLink onClick={()=>setShowMenu(false)} to='/about'><p className='px-4 py-2 rounded-lg inline-block'>ABOUT</p></NavLink>
        <NavLink onClick={()=>setShowMenu(false)} to='/contact'><p className='px-4 py-2 rounded-lg inline-block'>CONTACT</p></NavLink>
        {isHomePage && (
          <button
            onClick={() => {
              setShowMenu(false);
              window.open('https://sehat360-admin.vercel.app', '_blank');
            }}
            className='bg-primary text-white text-xs px-6 py-2 rounded-full hover:bg-gray-700 mt-2'
          >
            Admin Panel
          </button>
        )}
      </ul>
     </div>
    </div>
  )
}

export default Navbar