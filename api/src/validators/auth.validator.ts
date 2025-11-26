import { body } from 'express-validator'

export const signupValidation = [
  body('username').trim().notEmpty().withMessage('Username is required').isLength({ min: 3, max: 30 }).withMessage('Username must be 3-30 characters'),
  body('email').normalizeEmail().isEmail().withMessage('Please enter a valid email'),
  body('password').notEmpty().withMessage('password must be required').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
]

export const signinValidation = [
  body('email').normalizeEmail().isEmail().withMessage('Please enter a valid email'),
  body('password').notEmpty().withMessage('password must be required'),
]


export const verifyOtpValidation = [
  body('email').normalizeEmail().isEmail().withMessage('Please enter a valid email'),
  body('otp').trim().notEmpty().withMessage('OTP is required').isLength({min: 4, max: 8}).withMessage('invalid OTP')
]

export const resendOtpValidation = [
  body('email').normalizeEmail().isEmail().withMessage('Please enter a valid email')
]