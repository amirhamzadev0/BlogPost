import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';
const Navbar = () => {
  // to naviagte to different pages we use navigate hook
  
  const {navigate,token}=useAppContext()
  return (
    <div className='flex justify-between items-center py-5 mx-8  sm:mx-20 xl:mx-32'>
      <h1
  onClick={() => navigate("/")}
  className="text-2xl sm:text-3xl font-extrabold cursor-pointer"
>
  <span className="text-blue-600">Dev</span>Blog Hub
</h1>
      <button onClick={()=>navigate("/admin")} className="flex items-center gap-2 rounded-full
       text-sm cursor-pointer
        bg-primary text-white  px-10 py-2.5">
          {token?"Dashboard":"Login"}
        <img src={assets.arrow} alt="arrow" className='w-3' />
      </button>
    </div>
  )
}

export default Navbar
