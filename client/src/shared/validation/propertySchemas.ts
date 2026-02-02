import { z } from "zod";

const numberFromInput = (val: unknown) => {
  if (val === "" || val === null || val === undefined) return undefined;
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const n = Number(val);
    return Number.isNaN(n) ? undefined : n;
  }
  return undefined;
};

const optionalNumber = () =>
  z.preprocess(numberFromInput, z.number().min(0).optional());

const requiredNumber = (message: string) =>
  z.preprocess(
    numberFromInput,
    z.number({ invalid_type_error: message }).min(0, message)
  );

const propertyTypes = [
  "bungalow",
  "flat",
  "villa",
  "commercial",
  "shop",
  "plot",
] as const;

const listingTypes = ["rent", "sale"] as const;

const furnishingTypes = [
  "unfurnished",
  "semi-furnished",
  "fully-furnished",
] as const;

const ventilationTypes = ["natural", "mechanical", "both"] as const;

const availabilityStatuses = ["available", "sold", "occupied"] as const;

export const propertySchema = z
  .object({
    // Basic info
    name: z.string().max(120).optional().or(z.literal("")),
    type: z.enum(propertyTypes, {
      errorMap: () => ({ message: "Invalid property type" }),
    }),
    description: z.string().optional().or(z.literal("")),

    // Location
    location: z.string().trim().min(1, "Location is required"),
    city: z.string().trim().min(1, "City is required"),
    pincode: z
      .string()
      .trim()
      .min(4, "Pincode is required")
      .max(10, "Pincode is required"),
    address: z.string().optional().or(z.literal("")),
    landmark: z.string().optional().or(z.literal("")),

    // Property specs
    builtYear: optionalNumber(),
    sizeSqFt: requiredNumber("The size of the property is required"),
    lotSizeSqFt: optionalNumber(),
    bhk: optionalNumber(),
    bathrooms: optionalNumber(),
    balconies: optionalNumber(),
    floors: optionalNumber(),
    furnishing: z.enum(furnishingTypes).optional().or(z.literal("")),
    parkingSpots: optionalNumber(),

    // Ventilation
    hasNaturalLight: z.boolean().optional(),
    hasCrossVentilation: z.boolean().optional(),
    windowCount: optionalNumber(),
    ventilationType: z.enum(ventilationTypes).optional().or(z.literal("")),
    ventilationFeatures: z.string().optional().or(z.literal("")),

    // Listing details
    listingType: z.enum(listingTypes, {
      errorMap: () => ({ message: "Listing type is required" }),
    }),
    rentPricePerMonth: optionalNumber(),
    salePrice: optionalNumber(),
    securityDeposit: optionalNumber(),
    maintenanceFee: optionalNumber(),
    availabilityStatus: z
      .enum(availabilityStatuses)
      .optional()
      .or(z.literal("")),

    // Amenities
    amenities: z.string().optional().or(z.literal("")),

    // Outdoor
    privateGarden: z.boolean().optional(),
    terrace: z.boolean().optional(),
    lawnAreaSqFt: optionalNumber(),
  })
  .superRefine((data, ctx) => {
    // Conditional validation based on listing type
    if (
      data.listingType === "rent" &&
      (data.rentPricePerMonth == null ||
        Number.isNaN(data.rentPricePerMonth))
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["rentPricePerMonth"],
        message: "Rent (per month) is required",
      });
    }

    if (
      data.listingType === "sale" &&
      (data.salePrice == null || Number.isNaN(data.salePrice))
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["salePrice"],
        message: "Sale price is required",
      });
    }
  });

export type PropertySchema = z.infer<typeof propertySchema>;
