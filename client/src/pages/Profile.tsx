import React from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@/redux/store'

const Profile: React.FC = () => {
  const { currentUser } = useSelector((state: RootState) => state.user)
  return (
    <div className='p-3 max-w-lg mx-auto'>
      <h1 className='text-3xl font-semibold text-center my-7 text-lux-text font-display'>
          Profile
      </h1>
      <form className='flex flex-col gap-4 bg-lux-card border border-white/10 rounded-xl p-4 shadow-lux'>
        <img src={currentUser?.avatar} alt="profile" className='rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2 ring-1 ring-white/10'/>
        <input type="text" placeholder='username' id='username' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <input type="email" placeholder='email' id='email' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <input type="password" placeholder='password' id='password' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <button className='bg-lux-gold text-black rounded-lg p-2 md:p-3 uppercase hover:bg-lux-goldMuted disabled:opacity-80'>Update</button>
      </form>
      <div className="flex justify-center items-center gap-4 mt-5">
        <button className="bg-lux-surface text-white border border-white/10 px-5 py-2 rounded-lg shadow-lux hover:text-white transition focus:ring-2 focus:ring-lux-gold">
          Delete account
        </button>

        <button className="bg-lux-surface text-white border border-white/10 px-5 py-2 rounded-lg shadow-lux hover:text-white transition focus:ring-2 focus:ring-lux-gold">
          Sign out
        </button>
      </div>
    </div>
  )
}

export default Profile
