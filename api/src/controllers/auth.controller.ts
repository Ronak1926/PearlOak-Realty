import User from '../models/user.model'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import type { Request, Response } from 'express'
import { otpEmailTemplate, sendEmail } from '../utills/mailer'
import { isStrongPassword } from '../utills/strongPassword'

const generateStrongPassword = (length = 14): string => {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const lower = 'abcdefghijklmnopqrstuvwxyz'
  const digits = '0123456789'
  const special = '!@#$%^&*()_+-=[]{}|;:,.<>?'
  const all = upper + lower + digits + special

  const pick = (chars: string) => chars[crypto.randomInt(0, chars.length)]

  const buf: string[] = [pick(upper), pick(lower), pick(digits), pick(special)]
  while (buf.length < length) buf.push(pick(all))

  for (let i = buf.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1)
    ;[buf[i], buf[j]] = [buf[j], buf[i]]
  }

  const out = buf.join('')
  return isStrongPassword(out) ? out : generateStrongPassword(length)
}

export const signup = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    if (typeof password !== 'string' || !isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        fieldErrors: {
          password: [
            'Password must be at least 8 characters and include 1 uppercase letter, 1 number and 1 special character',
          ],
        },
      })
    }

    const existing = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (existing) {
      const fieldErrors: Record<string, string[]> = {};
      if (existing.username === username) fieldErrors.username = ['Username is already taken'];
      if (existing.email === email) fieldErrors.email = ['Email is already registered'];
      return res.status(409).json({ success: false, fieldErrors });
    }

    const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));
    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();

    try {
      await sendEmail({
        to: email,
        subject: "Verify your email",
        html: otpEmailTemplate(otp),
      });
    } catch (mailErr: unknown) {
      const message =
        typeof mailErr === 'object' && mailErr && 'message' in mailErr
          ? String((mailErr as { message?: unknown }).message)
          : undefined
      console.error("Email failed:", message || mailErr);
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP email. Please try again.",
      });
    }

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      authProvider: 'local',
      isVerified: false,
      optCode: otp,
      otpExpires: new Date(Date.now() + 10 * 60 * 1000),
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "OTP sent to email. Please verify to complete signup.",
      email,
    });

  } catch (error: unknown) {
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message)
        : undefined
    console.error("Signup failed:", message || error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: message,
    });
  }
};

export const signOut = async (req: Request, res: Response) => {
  const isProd = process.env.NODE_ENV === 'production'
  res.clearCookie('token', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
  })
  return res.status(200).json({ success: true, message: 'Signed out' })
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
          email: ['Email not verified. Please verify your email']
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
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({ message: 'Login successful', user: safeUser, token })
  } catch (error: unknown) {
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message)
        : undefined
    return res.status(500).json({ success: false, message: 'Something went wrong', error: message })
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

      if (!process.env.JWT_SECRET) {
        return res.status(500).json({ success: false, message: 'JWT secret not configured' })
      }

      const pendingToken = jwt.sign(
        {
          email,
          username: candidate,
          avatar: photo || '',
          authProvider: 'google',
        },
        process.env.JWT_SECRET,
        { expiresIn: '10m' },
      )

      return res.status(200).json({
        success: true,
        needsCompletion: true,
        suggestedUsername: candidate,
        pendingToken,
      })
    } else {
      let changed = false
      if ((user as unknown as { authProvider?: unknown }).authProvider !== 'google') {
        ;(user as unknown as { authProvider?: string }).authProvider = 'google'
        changed = true
      }
      if (!user.isVerified) {
        user.isVerified = true
        changed = true
      }
      if (!user.avatar && photo) {
        user.avatar = photo
        changed = true
      }
      if (changed) {
        await user.save()
      }
    }

    const safeUser = await User.findById(user._id).select('-password')
    const token = jwt.sign({ id: safeUser!._id }, process.env.JWT_SECRET as string, { expiresIn: '7d' })

    const isProd = process.env.NODE_ENV === 'production'
    res.cookie('token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({ success: true, needsCompletion: false, message: 'Google authentication successful', user: safeUser, token })
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Google authentication failed', error })
  }
}

export const googleComplete = async (req: Request, res: Response) => {
  try {
    const { pendingToken, username, password, confirmPassword } = (req.body || {}) as {
      pendingToken?: string
      username?: string
      password?: string
      confirmPassword?: string
    }

    const fieldErrors: Record<string, string[]> = {}

    if (!pendingToken) fieldErrors.pendingToken = ['Missing pending token']
    if (!username || !username.trim()) fieldErrors.username = ['Username is required']
    if (!password) fieldErrors.password = ['Password is required']
    if (!confirmPassword) fieldErrors.confirmPassword = ['Confirm password is required']

    if (password && !isStrongPassword(password)) {
      fieldErrors.password = [
        ...(fieldErrors.password || []),
        'Password must be at least 8 characters and include 1 uppercase letter, 1 number and 1 special character',
      ]
    }

    if (password && confirmPassword && password !== confirmPassword) {
      fieldErrors.confirmPassword = [
        ...(fieldErrors.confirmPassword || []),
        'Passwords do not match',
      ]
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({ success: false, fieldErrors })
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: 'JWT secret not configured' })
    }

    const decoded = jwt.verify(pendingToken as string, process.env.JWT_SECRET) as {
      email?: string
      username?: string
      avatar?: string
      authProvider?: string
    }

    if (!decoded?.email) {
      return res.status(400).json({ success: false, message: 'Invalid pending token' })
    }

    const normalizedUsername = String(username).trim()

    const existingEmail = await User.findOne({ email: decoded.email })
    if (existingEmail) {
      return res.status(409).json({ success: false, message: 'Email is already registered' })
    }

    const existingUsername = await User.findOne({ username: normalizedUsername })
    if (existingUsername) {
      return res.status(409).json({ success: false, fieldErrors: { username: ['Username is already taken'] } })
    }

    const hashedPassword = bcrypt.hashSync(String(password), bcrypt.genSaltSync(10))

    const newUser = new User({
      username: normalizedUsername,
      email: decoded.email,
      password: hashedPassword,
      avatar: decoded.avatar || '',
      authProvider: 'google',
      isVerified: true,
    })

    const saved = await newUser.save()
    const safeUser = await User.findById(saved._id).select('-password')

    const token = jwt.sign({ id: safeUser!._id }, process.env.JWT_SECRET as string, { expiresIn: '7d' })

    const isProd = process.env.NODE_ENV === 'production'
    res.cookie('token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(201).json({ success: true, message: 'Google signup completed', user: safeUser, token })
  } catch {
    return res.status(500).json({ success: false, message: 'Failed to complete Google signup' })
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
      path: '/',
      maxAge: 7*24*60*60*1000
    })

    return res.status(200).json({success: true, message: 'Email Verified Successfully', user: safeUser, token})
  }catch(error: unknown) {
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message)
        : undefined
    return res.status(500).json({ success: false, message: 'Verification failed', error: message })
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
  } catch(error: unknown) {
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message)
        : undefined
    return res.status(500).json({
      success: false,
      message: 'Failed to resend OTP', error: message
    })
  }
}



