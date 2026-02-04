export type ListingType = "rent" | "sale";

export interface PropertyOwner {
  _id: string;
  username: string;
  avatar?: string;
}

export type LikeBy = string | { _id: string };

export interface Property {
  id: any;
  _id: string;
  owner?: PropertyOwner;
  name?: string;
  type: string;
  description?: string;
  location: string;
  city: string;
  pincode: string;
  address?: string;
  landmark?: string;
  listingType: ListingType;
  rentPricePerMonth?: number;
  salePrice?: number;
  securityDeposit?: number;
  maintenanceFee?: number;
  sizeSqFt: number;
  bhk?: number;
  bathrooms?: number;
  balconies?: number;
  floors?: number;
  furnishing?: "unfurnished" | "semi-furnished" | "fully-furnished";
  parkingSpots?: number;
  availabilityStatus?: "available" | "sold" | "occupied";
  amenities?: string[];
  builtYear?: number;
  lotSizeSqFt?: number;
  hasNaturalLight?: boolean;
  hasCrossVentilation?: boolean;
  windowCount?: number;
  ventilationType?: "natural" | "mechanical" | "both";
  ventilationFeatures?: string[];
  privateGarden?: boolean;
  terrace?: boolean;
  lawnAreaSqFt?: number;
  images: { url: string }[];
  likesBy?: LikeBy[];
  createdAt?: string;
}
