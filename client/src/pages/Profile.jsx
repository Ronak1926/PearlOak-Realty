import React from 'react'
import { useSelector } from 'react-redux'

const Profile = () => {

  const { currentUser } = useSelector((state) => state.user)
  return (
    <div className='p-3 max-w-lg mx-auto'>
      <h1 className='text-3xl font-semibold text-center my-7'>
        Profile
      </h1>
      <form className='flex flex-col gap-4'>
        <img src={currentUser?.avatar} alt="profile" className='rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2' />
        <input type="text" placeholder='username' id='username' className='border p-2 md:p-3 rounded-lg' />
        <input type="email" placeholder='email' id='email' className='border p-2 md:p-3 rounded-lg' />
        <input type="password" placeholder='password' id='password' className='border p-2 md:p-3 rounded-lg' />
        <button className='bg-slate-700 text-white rounded-lg p-2 md:p-3 uppercase hover:opacity-95 disabled:opacity-80'>Update</button>
      </form>

      <div className="flex justify-center items-center gap-4 mt-5">
        <button className="text-red-600 border border-red-600 px-4 py-1 rounded hover:bg-red-600 hover:text-white transition">
          Delete account
        </button>

        <button className="text-red-600 border border-red-600 px-4 py-1 rounded hover:bg-red-600 hover:text-white transition">
          Sign out
        </button>
      </div>


    </div>
  )
}

export default Profile



/* 

<div className='p-3 max-w-lg mx-auto'>
      
      <div className="flex justify-between mt-5">
        <span className='text-red-700 cursor-pointer'>Delete account</span>
        <span className='text-red-700 cursor-pointer'>Sign out</span>
      </div>
    </div>
    
    */