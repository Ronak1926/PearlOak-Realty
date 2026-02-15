import express, { Request, Response, NextFunction } from 'express';
import { signup, signIn, signOut, google, verifyOtp, resendOtp } from '../controllers/auth.controller';
import { verifyOtpValidation, resendOtpValidation } from '../validators/auth.validator';
import { validationResult } from 'express-validator';

const router = express.Router();

router.post('/signup', (req: Request, res: Response) => {
  signup(req, res);
});

router.post('/signin', (req: Request, res: Response) => {
  signIn(req, res);
});

router.post('/signout', (req: Request, res: Response) => {
  signOut(req, res);
});

router.post('/google', (req: Request, res: Response) => {
  google(req, res);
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
