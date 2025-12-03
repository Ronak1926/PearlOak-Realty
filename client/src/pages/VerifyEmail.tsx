import http from '@/lib/http'
import { AppDispatch } from '@/redux/store'
import { signInFailure, signInStart, signInSuccess } from '@/redux/user/userSlice'
import React, { FormEvent, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
const useQuery = () => new URLSearchParams(useLocation().search)
const VerifyEmail = () => {
   const query = useQuery()
   const navigate = useNavigate()
   const dispatch = useDispatch<AppDispatch>()
   const email = query.get('email') || ''

   const [otp, setOtp] = useState<string>('')
   const [loading, setLoading] = useState<boolean>(false)
   const [message, setMessage] = useState<string | null>(null)
   const [error, setError] = useState<string | null>(null)
   const [cooldown, setCooldown] = useState(0)

   useEffect(() => {
     if(cooldown <= 0) return 
     const t = setInterval(() => setCooldown((c) => c-1), 1000)
     return () => clearInterval(t)
   },[cooldown])

   const handleVerify = async(e:FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setError(null)
    if(!email) {
        setError('Missing email in URL')
        return
    }

    try{
        setLoading(true)
        dispatch(signInStart())
        const res = await http.post('/auth/verify-otp',{
            email,otp
        })
        dispatch(signInSuccess(res?.data?.user))
        navigate('/')
    } catch(err: any) {
        const data = err.response?.data
        const msg = data?.message || "Verification failed"
        setError(msg)
        dispatch(signInFailure({general: [msg]}))
    } finally {
        setLoading(false)
    }
   }

   const handleResend = async() => {
        setMessage(null)
        setError(null)
        if(!email){
            setError("Missing email in URL")
            return
        }
        try {
            setLoading(true)
            await http.post('/auth/resend-otp', { email })
            setMessage('OTP resent. Please check your email.')
            setCooldown(30)
        } catch (err: any) {
            const data = err.response?.data
            setError(data?.message || 'Failed to resend')
        } finally {
            setLoading(false)
        }
   }
   
    return (
    <div className='p-6 md:max-w-md mx-auto bg-pearl-card border border-pearl-border shadow-pearl rounded-xl mt-10 text-pearl-text'>
      <h1 className='text-3xl text-center font-bold mb-2 text-pearl-text font-display'>Verify Email</h1>
      <p className='text-center text-sm text-pearl-subtle mb-6'>We sent a 6-digit code to
        <span className='text-pearl-text fond-medium'>
            {email || 'your email'}
        </span>
      </p>


      <form className='flex flex-col gap-4' onSubmit={handleVerify}>
         <div className='flex flex-col gap-1'>
            <label htmlFor="otp" className='text-xs text-pearl-subtle'>Enter OTP</label>
            <input 
                type="text"
                id='otp'
                inputMode='numeric'
                placeholder='Enter 6 digit code'
                className='bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition' 
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g,'').slice(0,8))}
                required
                autoComplete='one-time-code'
                />
         </div>

         {message && <div className='text-green-500 text-sm'>{message}</div>}
         {error && <div className='text-red-500 text-sm'>{error}</div>}

         <button type='submit' disabled={loading || otp.length < 4} className='bg-pearl-primary text-pearl-bg p-3 rounded-lg uppercase hover:bg-pearl-primaryHover disabled:opacity-70 flex items-center justify-center gap-2 transition-all'>
            {loading ? 'Verifying...':'Verify'}
            </button>
      </form>
       <button type="button" onClick={handleResend} disabled={loading || cooldown > 0} className="mt-4 w-full bg-pearl-primary text-pearl-bg p-3 rounded-lg uppercase hover:bg-pearl-primaryHover disabled:opacity-70 transition-all">
        {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
      </button>
    </div>
  )
}

export default VerifyEmail
