import express, { Request, Response, NextFunction } from 'express';
import { signup, signIn, signOut, google, googleComplete, verifyOtp, resendOtp } from '../controllers/auth.controller';
import { verifyOtpValidation, resendOtpValidation, signupValidation, signinValidation } from '../validators/auth.validator';
import { validationResult } from 'express-validator';

const router = express.Router();

router.post('/signup',signupValidation, (req: Request, res: Response) => {
  const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
  signup(req, res);
});

router.post('/signin',signinValidation, (req: Request, res: Response) => {
  const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
  signIn(req, res);
});

router.post('/signout', (req: Request, res: Response) => {
  const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
  signOut(req, res);
});

router.post('/google', (req: Request, res: Response) => {
  google(req, res);
});

router.post('/google/complete', (req: Request, res: Response) => {
  googleComplete(req, res);
});


router.post(
  '/verify-otp',
  verifyOtpValidation,
  (req: Request, res: Response)  => {
    const error = validationResult(req)
    if(!error.isEmpty()){
      const fieldErrors: Record<string, string[]> = {}
      error.array().forEach((err) => {
        const rawKey = (err as { path?: string; param?: string }).path || (err as { path?: string; param?: string }).param
        const key = rawKey || 'general'
        if(!fieldErrors[key]) {
          fieldErrors[key] = []
        }
        fieldErrors[key].push(err.msg)
      })
      return res.status(400).json({
        success: false,
        fieldErrors
      })
    }
    verifyOtp(req,res) 
  }
)

router.post(
  '/resend-otp',
  resendOtpValidation,
  (req: Request, res: Response) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const fieldErrors: Record<string, string[]> = {}
      errors.array().forEach((err) => {
        const rawKey = (err as { path?: string; param?: string }).path || (err as { path?: string; param?: string }).param
        const key = rawKey || 'general'
        if (!fieldErrors[key]) fieldErrors[key] = []
        fieldErrors[key].push(err.msg)
      })
      return res.status(400).json({ success: false, fieldErrors })
    }
    resendOtp(req, res)
  }
)

export default router;
