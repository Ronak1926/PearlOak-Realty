import React from 'react'
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { app } from '@/firebase'
import http from '@/lib/http'
import { useDispatch } from 'react-redux'
import { signInSuccess } from '@/redux/user/userSlice'
import { useNavigate } from 'react-router-dom'
import type { AppDispatch } from '@/redux/store'

const OAuth: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const handleGoogleClick = async () => {
    try {
      const provider = new GoogleAuthProvider()
      const auth = getAuth(app)
      const result = await signInWithPopup(auth, provider)

      const res = await http.post(
        '/auth/google',
        {
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        }
      )

      dispatch(signInSuccess(res?.data?.user))
      navigate('/')
    } catch (error: any) {
      console.log('Could not sign in with google', error?.response?.data || error?.message || error)
    }
  }
  return (
    <button
      type='button'
      onClick={handleGoogleClick}
      className="bg-pearl-primary text-pearl-bg p-3 rounded-lg uppercase hover:bg-pearl-primaryHover disabled:opacity-70 flex items-center justify-center gap-2 transition-all"
    >
      Continue With Google
    </button>
  )
}

export default OAuth
