import express, { Request, Response, NextFunction } from 'express';
import { signup, signIn, google, verifyOtp, resendOtp } from '../controllers/auth.controller';
import { signupValidation, signinValidation,verifyOtpValidation, resendOtpValidation } from '../validators/auth.validator';
import { validationResult } from 'express-validator';

const router = express.Router();

router.post(
  '/signup',
  signupValidation,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const fieldErrors: Record<string, string[]> = {};

      errors.array().forEach((err) => {
        const key = (err as any).path || (err as any).param;
        if (!fieldErrors[key]) fieldErrors[key] = [];
        fieldErrors[key].push(err.msg);
      });

      return res.status(400).json({ success: false, fieldErrors });
    }

    signup(req, res, next);
  }
);

router.post(
  '/signin',
  signinValidation,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const fieldErrors: Record<string, string[]> = {};

      errors.array().forEach((err) => {
        const key = (err as any).path || (err as any).param;
        if (!fieldErrors[key]) fieldErrors[key] = [];
        fieldErrors[key].push(err.msg);
      });

      return res.status(400).json({ success: false, fieldErrors });
    }

    signIn(req, res);
  }
);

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
        const key = (err as any).path || (err as any).param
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
        const key = (err as any).path || (err as any).param
        if (!fieldErrors[key]) fieldErrors[key] = []
        fieldErrors[key].push(err.msg)
      })
      return res.status(400).json({ success: false, fieldErrors })
    }
    resendOtp(req, res)
  }
)

export default router;
