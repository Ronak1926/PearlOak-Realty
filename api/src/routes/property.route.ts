import express, {Request, Response} from "express"
import { requireAuth } from "../middleware/auth"
import { uploadPropetyImages } from "../middleware/upload"
import { createPropertyValidation, idParamValidation, listQueryValidation } from "../validators/property.validators"
import { validationResult } from "express-validator"
import { createProperty, getProperty, listProperties } from "../controllers/property.controller"
import { deleteProperty } from "../controllers/property.controller"
const router = express.Router()

//create
router.post('/', requireAuth, uploadPropetyImages, createPropertyValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ success: false, fieldErrors: errors.mapped() })
    }
    return createProperty(req, res)
})

// get by ID
router.get("/:id", idParamValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
    return getProperty(req, res)
})

// Delete
router.delete(':/id', requireAuth, idParamValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) return res.status(400).json({
        success: false, fieldErrors: errors.mapped()
    })
    return deleteProperty(req, res)
})

// listing via filter 

router.get('/', listQueryValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false, 
            fieldErrors: errors.mapped()
        })
    }
    return listProperties(req,res)
})


export default router


