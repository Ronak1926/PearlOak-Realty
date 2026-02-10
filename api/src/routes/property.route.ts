import express, {Request, Response} from "express"
import { requireAuth } from "../middleware/auth"
import { uploadPropertyImages } from "../middleware/upload"
import { createPropertyValidation, idParamValidation, listQueryValidation, updatePropertyValidation, filterPropertiesValidation } from "../validators/property.validators"
import { validationResult } from "express-validator"
import { createProperty, filterProperties, getProperty, likeProperty, listProperties, unlikeProperty, updateProperty } from "../controllers/property.controller"
import { deleteProperty } from "../controllers/property.controller"
const router = express.Router()

//create
router.post('/', requireAuth, uploadPropertyImages,createPropertyValidation, (req: Request, res: Response) => {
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
router.delete('/:id', requireAuth, idParamValidation, (req: Request, res: Response) => {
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


// update with optional images replacing previous

router.patch('/:id', requireAuth, uploadPropertyImages, updatePropertyValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
    return updateProperty(req, res)
} )

// for likes
router.post('/:id/like', requireAuth, idParamValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
    return likeProperty(req, res)
})

// for the unlike 
router.delete("/:id/like", requireAuth, idParamValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
    return unlikeProperty(req, res)
})


export default router


// filtering

router.post("/filter", filterPropertiesValidation, (req: Request, res: Response) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            fieldErrors: errors.mapped()
        })
    }
    return filterProperties(req, res)
})