import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import type { RootState } from '@/redux/store'
import type { AppDispatch } from '@/redux/store'
import { signOut } from '@/redux/user/userSlice'
import { useNavigate } from 'react-router-dom'
import http from '@/lib/http'
import ConfirmModal from '@/components/ConfirmModal'

const Profile: React.FC = () => {

  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const [confirmType, setConfirmType] = useState<null | 'signout' | 'delete'>(null)

  const handleSignOut = async () => {
    setConfirmType('signout')
  }

  const handleDelete = async () => {
    setConfirmType('delete')
  }


  const { currentUser } = useSelector((state: RootState) => state.user)
  return (
    <div className='p-3 max-w-lg mx-auto'>
      <h1 className='text-3xl font-semibold text-center my-7 text-lux-text font-display'>
          Profile
      </h1>
      <form className='flex flex-col gap-4 bg-lux-card border border-white/25 rounded-xl p-4 shadow-lux'>
        <img src={currentUser?.avatar} alt="profile" className='rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2 ring-1 ring-white/10'/>
        <input type="text" placeholder='username' id='username' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/25 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <input type="email" placeholder='email' id='email' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/25 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <input type="password" placeholder='password' id='password' className='bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/25 p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold' />
        <button className='bg-lux-gold text-black rounded-lg p-2 md:p-3 uppercase hover:bg-lux-goldMuted disabled:opacity-80'>Update</button>
      </form>
      <div className="flex justify-center items-center gap-4 mt-5">
        <button className="bg-lux-surface text-white border border-white/25 px-5 py-2 rounded-lg shadow-lux hover:text-white transition focus:ring-2 focus:ring-lux-gold" onClick={handleDelete}>
          Delete account
        </button>

        <button className="bg-lux-surface text-white border border-white/25 px-5 py-2 rounded-lg shadow-lux hover:text-white transition focus:ring-2 focus:ring-lux-gold" onClick={handleSignOut}>
          Sign out
        </button>
      </div>
      <ConfirmModal 
        open={!!confirmType}
        title={confirmType === 'delete' ? 'Delete Account' : 'Signout'}
        description={
          confirmType === 'delete'? 'This will permanently delete your account. continue?':
          'Are you sure you want to signout?'
        }

        confirmText={confirmType === 'delete' ? 'Delete': 'Signout'}
        confirmVariant={confirmType === 'delete' ? 'danger' : 'primary'}
        onCancel={() => setConfirmType(null)}
        onConfirm={async() => {
          try {
            if (confirmType === 'delete') {
               await http.delete('/user/me')
            }
            await dispatch(signOut())
            navigate('/')
          } catch (e) {
            if (confirmType === 'delete') {
              console.log("Failed to delete account" , e)
            } 
          } finally {
              setConfirmType(null)
          }
        }}
      />
    </div>

  )
}

export default Profile
