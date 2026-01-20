import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets_admin/assets";

const Dashboard = () => {
  const { aToken, dashData, dashboardData ,appointmentCancel} = useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      dashboardData();
    }
  }, [aToken]);
  return (
    dashData && (
      <div className="m-5 ">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
            <img src={assets.doctor_icon} alt="" className="w-14" />
            <div>
          <p className="text-xl font-semibold text-gray-600">
            {dashData.doctors}
          </p>
          <p className="text-gray-400">Doctors</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
            <img src={assets.patients_icon} alt="" className="w-14" />
            <div>
          <p className="text-xl font-semibold text-gray-600">
            {dashData.users}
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
            {dashData?.latestAppointment?.slice(0,5)?.map((item,index)=>(
              <div className="flex items-center gap-3 px-3 py-3 hover:bg-gray-100" key={index}>
                <img src={item.docData.image} alt=""  className="w-10 rounded-full"/>
                <div className="flex-1 text-sm">
                  <p className="text-gray-800 font-medium">{item.docData.name}</p>
                  <p className="text-gray-800">{slotDateFormat(item.slotDate)}</p>
                </div>
                {item.cancelled ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                    :item.isCompleted
                    ?<p className='text-green-400 text-xs font-medium'>Completed</p>
                    :<img   onClick={()=>appointmentCancel(item._id)} src={assets.cancel_icon} className='w-10 cursor-pointer'/>}
              </div>
            ))}
          </div>
      </div>
    )
  );
};

export default Dashboard;
