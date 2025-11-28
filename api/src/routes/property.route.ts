import express, {Request, Response} from "express"
import { requireAuth } from "../middleware/auth"
import { uploadPropetyImages } from "../middleware/upload"
import { createPropertyValidation } from "../validators/property.validators"
import { validationResult } from "express-validator"
import { createProperty } from "../controllers/property.controller"
const router = express.Router()

router.post('/', requireAuth, uploadPropetyImages, createPropertyValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ success: false, fieldErrors: errors.mapped() })
    }
    return createProperty(req, res)
})
export default router