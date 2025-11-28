import mongoose, {Schema, Document, Model, Types} from "mongoose";
export type PropertyType = 'bungalow' | 'flat' | 'villa' | 'commercial' | 'shop' | 'plot'

export type ListingType = 'rent' | 'sell'

export interface Iproperty extends Document{
    owner: Types.ObjectId
    name?: string
    type: PropertyType
    location: string
    city: string
    pincode: string
    sizeSqFt: number
    listingType: ListingType
    rentPricePerMonth?: number
    salePrice?: number
    bhk?: number
    parkingSports?: number
    floors?: number
    privateGarden?: boolean
    images: {url: string; publicId: string} []
}

const imageSchema = new Schema<{url: string, publicId: string}>(
    {
        url: {type: String,required: true},
        publicId:{type:String,required: true},
    },
    {_id: false}
)

const propertySchema = new Schema<Iproperty>(
    {
        owner: {type: Schema.Types.ObjectId, ref:'User',required: true, index: true},
        name: {type: String,trim: true},
        type: {
            type: String,
            enum:['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot'],
            required:true
        },
        location: {
            type: String,
            required: true,
            trim: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        pincode: {
            type: String,
            required: true,
            trim: true
        },
        sizeSqFt: {
            type: Number,
            required: true,
            trim: true,
            min: 0
        },
        listingType: {
            type: String,
            enum:['rent','sell'],
            required: true
        },
        rentPricePerMonth: {
            type: Number,
            min: 0,
            trim:true,
        },
        salePrice: {
            type: Number,
            trim: true,
            min: 0
        },
        bhk: {
            type: Number,
            trim:true,
            min: 0
        },
        parkingSports: {
            type: Number,
            min: 0,
            default: 0
        },
        floors:{
            type: Number,
            min: 0,
            default: 0
        },
        privateGarden: {
            type: Boolean,
            default:false
        },
        images: {
            type:[imageSchema],
            default: []
        }
    },
    {timestamps: true}
)

const Property: Model<Iproperty> = mongoose.model<Iproperty>('Property',propertySchema)
export default propertySchema