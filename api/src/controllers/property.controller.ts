import  type { Request, Response } from "express";
import { Types } from "mongoose";
import Property from '../models/property.model'
import { validationResult } from "express-validator";
import { deleteByPublicId, uploadBuffer } from "../utills/cloudinary";
import {buildNumberRanges} from "../utills/buildNumberRanges";
import { parsePostedSince } from "../utills/parsePostedSince";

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


export const filterProperties = async(req: Request, res: Response) => {
    try {
        const errors = validationResult(req)
        if(!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                fieldErrors: errors.mapped()
            })
        }

        const {
            page = 1,
            limit = 20,
            sortBy = 'createdAt',
            sortOrder = 'desc',

            owner,
            city,
            cities,
            location,
            pincode,

            types,
            listingTypes,
            availabilityStatuses,
            furnishings,

            bhk,
            bathrooms,
            floors,

            priceMin,
            priceMax,
            rentMin,
            rentMax,
            saleMin,
            saleMax,
            sizeMin,
            sizeMax,
            lotSizeMin,
            lotSizeMax,

            privateGarden,
            terrace,
            hasNaturalLight,
            hasCrossVentilation,

            amenities,
            ventilationTypes,

            postedSince
        } = req.body as Record<string, unknown>

        const filter: Record<string, unknown> = {}

        if (owner) filter.owner = owner

        if (typeof city === 'string' && city.trim()) {
            filter.city = city.trim()
        }

        if (Array.isArray(cities) && cities.length > 0) {
            filter.city = { $in: cities.filter(c => typeof c === 'string' && c.trim()).map(c => c.trim()) }
        }
        if (location && typeof location === 'string' && location.trim()) {
            filter.location = { $regex: location.trim(), $options: 'i' }
        }
        /* pincode, types, listingtypes, availabilitystatuses */

        if(Array.isArray(types) && types.length > 0) {
            filter.type = { $in: types.filter(t => typeof t === 'string' && t.trim()).map(c => c.trim())}
        }

        if (typeof pincode === 'string' && pincode.trim()) {
            filter.pincode = pincode.trim()
        }

        if (Array.isArray(listingTypes) && listingTypes.length > 0) {
            filter.listingType = { $in: listingTypes.filter(t => typeof t === 'string' && t.trim()).map(c => c.trim()) }
        }

        if (Array.isArray(availabilityStatuses) && availabilityStatuses.length > 0) {
            filter.availablityStatus = { $in : availabilityStatuses.filter(s => typeof s === 'string' && s.trim()).map(c => c.trim())}
        }
        if (Array.isArray(furnishings) && furnishings.length > 0) {
            filter.furnishing = { $in: furnishings.filter(f => typeof f === 'string' && f.trim()).map(c => c.trim()) }
        }

        if (Array.isArray(bhk) && bhk.length > 0) {
            filter.bhk = { $in: bhk.filter(n => typeof n === 'number' && !isNaN(n)) }
        }
        if (Array.isArray(bathrooms) && bathrooms.length > 0) {
            filter.bathrooms = { $in: bathrooms.filter(n => typeof n === 'number' && !isNaN(n)) }
        }
        if (Array.isArray(floors) && floors.length > 0) {
            filter.floors = { $in: floors.filter(n => typeof n === 'number' && !isNaN(n)) }
        }

        const sizeRange = buildNumberRanges(sizeMin as number | undefined, sizeMax as number | undefined)
        if (sizeRange) filter.sizeSqFt = sizeRange

        const lotsizeRange = buildNumberRanges(lotSizeMin as number | undefined, lotSizeMax as number | undefined)
        if (lotsizeRange) filter.lotSizeSqFt = lotsizeRange

        const rentRange = buildNumberRanges (priceMin as number | undefined, priceMax as number | undefined)
        if (rentRange) filter.rentPricePerMonth = rentRange

        const saleRange = buildNumberRanges(saleMin as number | undefined, saleMax as number | undefined)
        if (saleRange) filter.salePrice = saleRange


        const priceRange = buildNumberRanges(priceMin as number | undefined, priceMax as number | undefined)

        if (priceRange) {
            filter.$or = [
                { rentPricePerMonth: priceRange },
                { salePrice: priceRange },
            ]
        }

        if (typeof privateGarden === 'boolean') filter.privateGarden = privateGarden
        if (typeof terrace === 'boolean') filter.terrace = terrace
        if (typeof hasNaturalLight === 'boolean') filter.hasNaturalLight = hasNaturalLight
        if (typeof hasCrossVentilation === 'boolean') filter.hasCrossVentilation = hasCrossVentilation

        if (Array.isArray(amenities) && amenities.length) {
            filter.amenities = { $all: amenities }
        }


        if (Array.isArray(ventilationTypes) && ventilationTypes.length) {
            filter.ventilationType = { $in: ventilationTypes }
        }

        const since = parsePostedSince(typeof postedSince === 'string' ? postedSince : undefined) 
        if (since) {
            filter.createdAt = { $gte: since }
        }

        const safePage = Math.max(1, Number(page) || 1)
        const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20))

        const allowedSortBy = new Set([
            'createdAt',
            'updatedAt',
            'rentPricePerMonth',
            'salePrice',
            'sizeSqFt',
        ])


        const finalSortBy = allowedSortBy.has(String(sortBy)) ? String(sortBy) : 'createdAt'
        const finalSortOrder = String(sortOrder) === 'asc' ? 1 : -1

        const [total, items] = await Promise.all([
            Property.countDocuments(filter),
            Property.find(filter)
                .sort({ [finalSortBy]: finalSortOrder })
                .skip((safePage - 1) * safeLimit)
                .limit(safeLimit)
                .populate('owner', 'username avatar'),
        ])

        return res.status(200).json({
            success: true,
            data: items,
            meta: {
                page: safePage,
                limit: safeLimit,
                total,
                totalPages: Math.ceil(total / safeLimit),
                sortBy: finalSortBy,
                sortOrder: finalSortOrder === 1 ? 'asc' : 'desc',
            },
        })
    } catch (error: unknown) {
        return res.status(500).json({
            success: false,
            message: 'Failed to filter properties',
            error: getErrorMessage(error),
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