import  type { Request, Response } from "express";
import Property from '../models/property.model'
import { validationResult } from "express-validator";
import { uploadBuffer } from "../utills/cloudinary";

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
            location,
            city,
            pincode,
            sizeSqFt,
            listingType,
            rentPricePerMonth,
            salePrice,
            bhk,
            parkingSpots,
            floors,
            privateGarden,
        } = req.body

        if (listingType === 'rent' && (rentPricePerMonth === undefined || rentPricePerMonth === null)){
            return res.status(400).json({
                success: false,
                message: "rentPriecePerMonth is required for the rent listings"
            })
        }

        if (listingType === "sell" && (salePrice === undefined || salePrice === null)) {
            return res.status(400).json({
                sucess:false,
                message: "salePrice is required for sell listings"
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
            location,
            city,
            pincode,
            sizeSqFt,
            listingType,
            rentPricePerMonth,
            salePrice,
            bhk,
            parkingSpots,
            floors,
            privateGarden,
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