import  type { Request, Response } from "express";
import { Types } from "mongoose";
import Property from '../models/property.model'
import { validationResult } from "express-validator";
import { deleteByPublicId, uploadBuffer } from "../utills/cloudinary";

type MulterFile = Express.Multer.File;

const getErrorMessage = (err: unknown): string | undefined => {
    if (typeof err === 'object' && err && 'message' in err) {
        return String((err as { message?: unknown }).message)
    }
    return undefined
}

function requiredImageCount(type?:string) {
    if(!type) return 0
    if(type === 'shop' || type === 'plot') return 2
    return 6
}

export const createProperty = async(req:Request, res: Response) => {
    try {
        const errors = validationResult(req)
        if(!errors.isEmpty()) {
            return res.status(400).json({success: false, fieldErros: errors.mapped()})
        }
        const owner = req.userId
        if(!owner) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            })
        }
        const {
            name,
            type,
            description,

            location,
            city,
            pincode,
            address,
            landmark,

            builtYear,
            sizeSqFt,
            lotSizeSqFt,
            bhk,
            bathrooms,
            balconies,
            floors,
            furnishing,
            parkingSpots,

            hasNaturalLight,
            hasCrossVentilation,
            windowCount,
            ventilationType,
            ventilationFeatures,

            listingType,
            rentPricePerMonth,
            salePrice,
            securityDeposit,
            maintenanceFee,
            availabilityStatus,
            amenities,

            privateGarden,
            terrace,
            lawnAreaSqFt,

        } = req.body

        if (listingType === 'rent' && (rentPricePerMonth === undefined || rentPricePerMonth === null)){
            return res.status(400).json({
                success: false,
                message: "rentPricePerMonth is required for the rent listings"
            })
        }

        if (listingType === "sale" && (salePrice === undefined || salePrice === null)) {
            return res.status(400).json({
                success:false,
                message: "salePrice is required for sale listings"
            })
        }

        const files = (Array.isArray(req.files) ? (req.files as MulterFile[]) : [])

        const needed = requiredImageCount(type)

        if (files.length < needed) {
            return res.status(400).json({
                success: false,
                message: `At least ${needed} images are required for ${type}`
            })
        }

        const uploads = await Promise.all(
            files.slice(0,needed).map((f) => uploadBuffer(f.buffer))
        )


        const doc = await Property.create({
            owner,
            name,
            type,
            description,
            location,
            city,
            pincode,
            address,
            landmark,
            builtYear,
            sizeSqFt,
            lotSizeSqFt,
            bhk,
            bathrooms,
            balconies,
            floors,
            furnishing,
            parkingSpots,
            hasNaturalLight,
            hasCrossVentilation,
            windowCount,
            ventilationType,
            ventilationFeatures,
            listingType,
            rentPricePerMonth,
            salePrice,
            securityDeposit,
            maintenanceFee,
            availabilityStatus,
            amenities,
            privateGarden,
            terrace,
            lawnAreaSqFt,
            images: uploads,
        })

        return res.status(201).json({
            success: true,
            data:doc
        })
    } catch(err: unknown){
        return res.status(500).json({ success: false, message: 'Failed to create property', error: getErrorMessage(err) })
    }
}


export const deleteProperty= async(req: Request, res: Response) => {
    try{
        const {id} = req.params
        const owner = req.userId
        const doc = await Property.findById(id)
        if(!doc) {
            return res.status(404).json({
                success: false,
                message: 'Property not found'
            })
        }
        if(!owner || String(doc.owner) !== String(owner)){
            return res.status(403).json({
                success: false,
                message: 'Forbidden'
            })
        }
        await Promise.all((doc.images || []).map((img) => deleteByPublicId(img.publicId)))
        await doc.deleteOne()

        return res.status(200).json({
            success: true,
            message: 'Deleted'
        })
    } catch(err: unknown) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Delete property',
            error: getErrorMessage(err)
        })
    }
}


export const getProperty = async(req: Request, res: Response) => {
    try {
        const {id} = req.params
        const doc = await Property.findById(id).populate('owner', 'username avatar')
        if(!doc) {
            return res.status(400).json({
                success: false,
                message: "Property Not found!"
            })
        }
        return res.status(200).json({
            success: true,
            data: doc
        })
    } catch (error: unknown) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch property",
            error: getErrorMessage(error)
        })
    }
}


export const listProperties = async(req: Request, res: Response) => {
    try {
        const { owner, city, type, listingType } = req.query as {
            owner?: string
            city?: string
            type?: string
            listingType?: string
        }
        const filter: Record<string, string> = {}
        if(owner) filter.owner = owner
        if(city) filter.city = city
        if(type) filter.type = type
        if(listingType) filter.listingType = listingType

        const items = await Property.find(filter).sort({
            createdAt: -1
        })
        return res.status(200).json({
            success: true,
            data: items
        })
    } catch (error: unknown) {
        return res.status(500).json({
            success: false,
            message: "Failed to list properties",
            error: getErrorMessage(error)
        })
        
    }
}

export const updateProperty = async(req: Request, res: Response) => {
    try{
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false,
                fieldErrors: errors.mapped()
            })
        }
        const {id} = req.params
        const owner = req.userId
        const doc = await Property.findById(id)
        if(!doc) {
            return res.status(404).json({
                success: false,
                message: 'Property not found'
            })
        }
        if(!owner || String(doc.owner) !== String(owner)) {
            return res.status(403).json({
                success: false,
                message: 'Forbidden'
            })
        }

        const body = req.body

        const files = (Array.isArray(req.files) ? (req.files as MulterFile[]) : [])
        if(files.length) {
            const needed = requiredImageCount(body.type || doc.type) 
            const uploads = await Promise.all(files.slice(0, needed).map((file) => uploadBuffer(file.buffer)))

            await Promise.all((doc.images || []).map((img) => deleteByPublicId(img.publicId)))
            body.images = uploads
        }

        if(body.listingType === 'rent' && (body.rentPricePerMonth === undefined || body.rentPricePerMonth === null)){
            return res.status(400).json({
                success: false,
                message: "rentPricePerMonth is required for rent listings"
            })
        }

        if (body.listingType === 'sale' && (body.salePrice === undefined || body.salePrice === null)) {
            return res.status(400).json({ 
                success: false,
                message: 'salePrice is required for sale listings' })
        }

        Object.assign(doc, body)
        await doc.save()
        return res.status(200).json({
            success: true,
            data: doc 
        })
    } catch(err: unknown) {
        return res.status(500).json({ 
            success: false, 
            message: 'Failed to update property', error: getErrorMessage(err)
        })
    }
}


export const likeProperty = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const userId = req.userId

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized!"
            })
        }
        
        const doc = await Property.findById(id)
        if (!doc) {
            return res.status(404).json({
                success: false,
                message: "Property not found"
            })
        }

        const alreadyLiked = (doc.likesBy || []).some((uid) => String(userId) === String(uid)) // if any of the value is true for the condition then it returns true
        if (!alreadyLiked) {
            if (!doc.likesBy) {
                doc.likesBy = [] // be a first one to like 😍
            }
            doc.likesBy.push(new Types.ObjectId(String(userId)))
            await doc.save()
        }
        return res.status(200).json({
            success: true,
            data: doc
        })
    } catch (error: unknown) {
        return res.status(500).json({
            success: false,
            message: "Failed to like the property",
            errors: getErrorMessage(error)
        })
    }
}


export const unlikeProperty = async(req: Request, res: Response) => {
    try {
        const {id} = req.params
        const userId = req.userId

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }
        const doc = await Property.findById(id);
        if (!doc) {
            return res.status(404).json({
                success: false,
                message: "Property Not Found!"
            })
        }

        doc.likesBy = (doc.likesBy || [] ).filter((uid) => String(uid) !== String(userId))
        await doc.save() 
        return res.status(200).json({
            success: true,
            data: doc
        })
        
    } catch (error: unknown) {
        return res.status(500).json({
            success: false,
            message: "Failed to unlike the property",
            errors: getErrorMessage(error)
        })
    }
}