import  type { Request, Response } from "express";
import Property from '../models/property.model'
import { validationResult } from "express-validator";
import { deleteByPublicId, uploadBuffer } from "../utills/cloudinary";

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

        const files = (((req as any).files as any[]) || []) as any[]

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
    } catch(err: any){
        return res.status(500).json({ success: false, message: 'Failed to create property', error: err?.message })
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
    } catch(err: any) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Delete property',
            error: err?.message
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
    } catch (error:any) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch property",
            error: error?.message
        })
    }
}


export const listProperties = async(req: Request, res: Response) => {
    try {
        const {owner, city, type, listingType} = req.query as any
        const filter: any = {}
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
    } catch (error:any) {
        return res.status(500).json({
            success: false,
            message: "Failed to list properties",
            error: error?.message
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

        const files = (((req as any).files as any[]) || []) as any 
        if(files.length) {
            const needed = requiredImageCount(body.type || doc.type) 
            const uploads = await Promise.all(files.slice(0, needed).map((file:any) => uploadBuffer(file.buffer)))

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
    } catch(err: any) {
        return res.status(500).json({ 
            success: false, 
            message: 'Failed to update property', error: err?.message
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
            (doc.likesBy as any[]).push(userId as any)
            await doc.save()
        }
        return res.status(200).json({
            success: true,
            data: doc
        })
    } catch (error:any) {
        return res.status(500).json({
            success: false,
            message: "Failed to like the property",
            errors: error?.message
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

        doc.likesBy = (doc.likesBy || [] ).filter((uid) => String(uid) !== String(id))
        await doc.save() 
        return res.status(200).json({
            success: true,
            data: doc
        })
        
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: "Failed to unlike the property",
            errors: error?.message
        })
    }
}