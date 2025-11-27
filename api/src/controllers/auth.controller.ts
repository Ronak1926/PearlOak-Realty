import User from '../models/user.model'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import type { Request, Response, NextFunction } from 'express'
import { otpEmailTemplate, sendEmail } from '../utills/mailer'

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, email, password } = req.body as { username: string; email: string; password: string }
    console.log("SMTP_HOST:", process.env.SMTP_HOST);
    console.log("SMTP_PORT:", process.env.SMTP_PORT);
    console.log("SMTP_USER:", process.env.SMTP_USER);
    console.log("SMTP_PASS:", process.env.SMTP_PASS ? "LOADED" : "MISSING");
    console.log("EMAIL_FROM:", process.env.EMAIL_FROM);


    const salt = bcrypt.genSaltSync(10)
    const hashedPassword = bcrypt.hashSync(password, salt)
    // const newUser = new User({ username, email, password: hashedPassword })
     const otp = (Math.floor(100000 + Math.random() * 900000)).toString()
    
     const existing = await User.findOne({ $or: [ { email }, { username } ] })
      if (existing) {
        const fieldErrors: Record<string, string[]> = {}
        if (existing.username === username) fieldErrors.username = ['Username is already taken']
        if (existing.email === email) fieldErrors.email = ['Email is already registered']
        return res.status(409).json({ success: false, fieldErrors })
      }

     const newUser = new User ({
      username,
      email,
      password: hashedPassword,
      isVerified: false,
      optCode: otp,
      otpExpires: new Date(Date.now() + 10 * 60 * 1000),
     })
    try {
      await newUser.save()
      try {
         await sendEmail({
          to: email,
          subject: 'Verify your email',
          html: otpEmailTemplate(otp),
      })
        return res.status(201).json({
          success: true,
          message: 'OTP sent to email. Please verify to complete the singup.', email
        })
      } catch (mailErr: any) {
          console.error('Email sending failed:', mailErr?.message || mailErr)
          return res.status(201).json({ success: true, message: 'Account created. Failed to send OTP email. Try resend.', email })
      }      
    } catch (error: any) {
    if (error && (error.code === 11000 || error.code === '11000')) {
      const fieldErrors: Record<string, string[]> = {};

      const keys = Object.keys(error.keyPattern || error.keyValue || {});
      for (const key of keys) {
        if (!fieldErrors[key]) fieldErrors[key] = [];

        if (key === "username") fieldErrors[key].push("Username is already taken");
        else if (key === "email") fieldErrors[key].push("Email is already registered");
        else fieldErrors[key].push(`${key} is already in use`);
      }

      return res.status(409).json({ success: false, fieldErrors });
    }
      console.error('Signup save failed:', error?.message || error)
      return res.status(500).json({ success: false, message: 'Failed to create user' })
    }
  } catch (error: any) {
    return res.status(500).json({ message: 'Something went wrong', error: error.message })
  }
}

export const signIn = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email: string; password: string }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ success: false, fieldErrors: { email: ['Email not registered'] } })
    }

    if(!user.isVerified) {
      return res.status(403).json({
        success: false,
        fieldErrors: {
          emails: ['Email not verified.Please verify your email']
        }
      })
    }

    const isMatch = bcrypt.compareSync(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ success: false, fieldErrors: { password: ['Invalid password'] } })
    }

    const safeUser = await User.findById(user._id).select('-password')

    const token = jwt.sign({ id: safeUser!._id }, process.env.JWT_SECRET as string, { expiresIn: '7d' })
    const isProd = process.env.NODE_ENV === 'production'
    res.cookie('token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({ message: 'Login successful', user: safeUser })
  } catch (error: any) {
    return res.status(500).json({ success: false, message: 'Something went wrong', error: error.message })
  }
}

export const google = async (req: Request, res: Response) => {
  try {
    const { name, email, photo } = (req.body || {}) as { name?: string; email?: string; photo?: string }
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' })

    let user = await User.findOne({ email })

    if (!user) {
      const base = (name || email.split('@')[0] || 'user')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 16) + Math.random().toString(36).slice(-4)

      let candidate = base || `user-${Math.random().toString(36).slice(-4)}`
      let attempts = 0
      while (attempts < 5) {
        const exists = await User.findOne({ username: candidate })
        if (!exists) break
        candidate = `${base}-${Math.floor(Math.random() * 10000)}`.slice(0, 30)
        attempts++
      }

      const randomPassword = Math.random().toString(36).slice(-12) + Math.random().toString(36).slice(-12)
      const salt = bcrypt.genSaltSync(10)
      const hashedPassword = bcrypt.hashSync(randomPassword, salt)

      const newUser = new User({ username: candidate, email, password: hashedPassword, avatar: photo || '' })
      user = await newUser.save()
    } else if (!user.avatar && photo) {
      user.avatar = photo
      await user.save()
    }

    const safeUser = await User.findById(user._id).select('-password')
    const token = jwt.sign({ id: safeUser!._id }, process.env.JWT_SECRET as string, { expiresIn: '7d' })

    const isProd = process.env.NODE_ENV === 'production'
    res.cookie('token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({ success: true, message: 'Google authentication successful', user: safeUser })
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Google authentication failed', error })
  }
}

interface ReqbodyEmail {
  email: string
  otp: string
}

export const verifyOtp = async (req: Request, res: Response) => {
  try{
    const {email, otp}: ReqbodyEmail = req.body 
    const user = await User.findOne({email})
    if(!user)
      return res.status(404).json({
        success:false,
        message: 'User not found'
      })
    
    if(user.isVerified) 
      return res.status(200).json({
          success:true,
          message: 'Already verified'
      })

    if(!user.optCode || !user.otpExpires) {
      return res.status(400).json({
        success: false,
        message: "OTP not requested"
      })
    }
    if(user?.otpExpires?.getTime() < Date.now() ) {
      return res.status(400).json({
        success: false,
        message: 'OTP expired'
      })
    }

    if(user.optCode !== otp) {
      return res.status(400).json({
        success: false, 
        message: 'Invalid OTP'
      })
    }

    user.isVerified = true
    user.optCode = undefined
    user.otpExpires = undefined
     
    await user.save()

    const safeUser = await User.findById(user._id).select('-password')
    const token = jwt.sign({id: safeUser!._id}, process.env.JWT_SECRET as string,{expiresIn: '7d'})
    const isProd = process.env.NODE_ENV === 'production'
    
    res.cookie('token',token,{
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      maxAge: 7*24*60*60*1000
    })

    return res.status(200).json({success: true, message: 'Email Verified Successfully', user: safeUser})
  }catch(error: any) {
    return res.status(500).json({ success: false, message: 'Verification failed', error: error.message })
  }
}

export const resendOtp = async (req: Request, res: Response) => {
  try{
    const {email} = req.body as {email : string}
    const user = await User.findOne({email})
    if(!user){
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }
    if(user.isVerified) {
      return res.status(400).json({
        success: false,
        massage: 'User already verified'
      })
    }

     const otp = (Math.floor(100000 + Math.random() * 900000)).toString()
     user.optCode = otp
     user.otpExpires = new Date(Date.now() + (10*60*1000))

     await user.save()
     await sendEmail({to: email, subject: 'Your OTP code', html: otpEmailTemplate(otp)})
     return res.status(200).json({success: true, message: 'OTP resent to email'})
  } catch(error : any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to resend OTP', error: error.message
    })
  }
}



