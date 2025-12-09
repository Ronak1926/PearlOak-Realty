import mongoose, {Schema, Document, Model, Types} from "mongoose";
export type PropertyType = 'bungalow' | 'flat' | 'villa' | 'commercial' | 'shop' | 'plot'

export type ListingType = 'rent' | 'sale'

export interface Iproperty extends Document{
    owner: Types.ObjectId
    // basic info
    name?: string
    type: PropertyType
    description?: string

    //location
    location: string
    city: string
    pincode: string
    address?: string
    landmark?: string
    
    // property specs
    builtYear?: number
    sizeSqFt: number
    lotSizeSqFt?: number
    bhk?: number
    bathrooms?: number
    balconies?: number
    floors?: number
    furnishing?: 'unfurnished' | 'semi-furnished' | 'fully-furnished'
    parkingSpots?: number

    // ventilation
    hasNaturalLight?: boolean;
    hasCrossVentilation?: boolean;
    windowCount?: number;
    ventilationType?: "natural" | "mechanical" | "both";
    ventilationFeatures?: string[];
    
    // listing details
    listingType: ListingType;
    rentPricePerMonth?: number;
    salePrice?: number;
    securityDeposit?: number;
    maintenanceFee?: number;
    availabilityStatus?: "available" | "sold" | "occupied";

    // Amenities
    amenities?: string[];

    // Outdoor
    privateGarden?: boolean;
    terrace?: boolean;
    lawnAreaSqFt?: number;

    // Images
    images: { url: string; publicId: string }[];

    likesBy?: Types.ObjectId[];

    createdAt: Date;
    updatedAt: Date;
}
const imageSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false }
);

const propertySchema = new Schema<Iproperty>(
    {
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        name: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            enum: ["bungalow", "flat", "villa", "commercial", "shop", "plot"],
            required: true,
        },
        description:{
            type: String,
            trim: true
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
        address: {
            type:String,
            trim: true
        },
        landmark: {
            type:String,
            trim: true
        },

        builtYear: Number,
        sizeSqFt: {
            type: Number,
            required: true,
            min: 0
        },
        lotSizeSqFt: {
            type: Number
        },
        bhk: {
            type: Number,
            min: 0
        },
        bathrooms: Number,
        balconies: Number,
        floors: {
            type: Number,
            min: 0,
            default: 0
        },
        furnishing: {
            type: String,
            enum: ['unfurnished', 'semi-furnished', 'fully-furnished']
        },
        parkingSpots: {
            type: Number,
            default: 0
        },
        
        
        hasNaturalLight: Boolean,
        hasCrossVentilation: Boolean,
        windowCount: Number,
        ventilationType: {
            type: String,
            enum: ['natural', 'mechanical','both']
        },
        ventilationFeatures: [String],

        listingType: {
            type: String,
            enum: ["rent", "sale"],
            required: true
        },
        rentPricePerMonth: Number,
        salePrice: Number,
        securityDeposit: Number,
        maintenanceFee: Number,
        availabilityStatus: {
            type: String,
            enum: ["available", "sold", "occupied"],
            default: "available",
        },
        amenities: [String],
        privateGarden: Boolean,
        terrace: Boolean,
        lawnAreaSqFt: Number,
        
        images: {
            type: [imageSchema],
        default: [],
        },

        likesBy: [{
            type:Schema.Types.ObjectId, 
            ref:'User', 
            default: []
        }]
    },
    { timestamps: true }
);


const Property: Model<Iproperty> = mongoose.model<Iproperty>(
  "Property",
  propertySchema
);

export default Property;