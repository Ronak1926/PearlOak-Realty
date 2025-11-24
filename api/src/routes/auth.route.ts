import express, { Request, Response, NextFunction } from 'express';
import { signup, signIn, google } from '../controllers/auth.controller';
import { signupValidation, signinValidation } from '../validators/auth.validator';
import { validationResult, ValidationError } from 'express-validator';

const router = express.Router();

router.post(
  '/signup',
  signupValidation,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const fieldErrors: Record<string, string[]> = {};

      errors.array().forEach((err: ValidationError & { path?: string }) => {
        const key = err.path || (err as any).param;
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

      errors.array().forEach((err: ValidationError & { path?: string }) => {
        const key = err.path || (err as any).param;
        if (!fieldErrors[key]) fieldErrors[key] = [];
        fieldErrors[key].push(err.msg);
      });

      return res.status(400).json({ success: false, fieldErrors });
    }

    signIn(req, res);
  }
);

router.post('/google', (req: Request, res: Response, next: NextFunction) => {
  google(req, res);
});

export default router;
