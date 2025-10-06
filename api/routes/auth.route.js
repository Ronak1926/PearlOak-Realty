import express from "express"
import { signup, signIn } from "../controllers/auth.controller.js";
import { signupValidation, signinValidation } from "../validators/auth.validator.js";
import { validationResult } from "express-validator";
const router = express.Router()

router.post("/signup", signupValidation, (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Build field-specific error map with arrays: { fieldName: [messages] }
        const fieldErrors = {};
        for (const err of errors.array()) {

            const key = err.path || err.param; // support different express-validator versions ,, here err.param is from express-validator and path is also same but for the new versions

            if (!fieldErrors[key]) fieldErrors[key] = [];
            fieldErrors[key].push(err.msg); 
        }
        return res.status(400).json({
            success: false,
            fieldErrors,
        });
    }
    signup(req, res, next);
})

router.post("/signin", signinValidation, (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const fieldErrors = {};
        for (const err of errors.array()) {
            const key = err.path || err.param;
            if (!fieldErrors[key]) fieldErrors[key] = [];
            fieldErrors[key].push(err.msg);
        }
        return res.status(400).json({
            success: false,
            fieldErrors,
        });
    }
    signIn(req, res, next);
})

export default router;