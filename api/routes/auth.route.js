import express from "express"
import { signup } from "../controllers/auth.controller.js";
import { signupValidation } from "../validators/auth.validator.js";
import { validationResult } from "express-validator";
const router = express.Router()

router.post("/signup",signupValidation,(req, res, next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success:false,
            errors:errors.array().map(err => err.msg)
        })
    }
    signup(req, res, next);
})

export default router;