import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCreatePropertyMutation, useGetPropertyQuery, useUpdatePropertyMutation } from "@/features/properties/api/propertyApi";
import { type DefaultValues, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { propertySchema, type PropertySchema } from "@/shared/validation/propertySchemas";
import type { Property } from "@/shared/types";

import BasicInfoSection from "./components/BasicInfoSection";
import LocationSection from "./components/LocationSection";
import SpecsSection from "./components/SpecsSection";
import VentilationSection from "./components/VentilationSection";
import PricingSection from "./components/PricingSection";
import AmenitiesSection from "./components/AmenitiesSection";
import OutdoorSection from "./components/OutdoorSection";
import ImagesSection from "./components/ImagesSection";
import SidebarSummary from "./components/SidebarSummary";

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

type PropertyType = (typeof propertyTypes)[number];
type ListingType = (typeof listingTypes)[number];

export type FormState = {
  name: string;
  type: PropertyType | "";
  description: string;
  location: string;
  city: string;
  pincode: string;
  address: string;
  landmark: string;
  builtYear?: number;
  sizeSqFt?: number;
  lotSizeSqFt?: number;
  bhk?: number;
  bathrooms?: number;
  balconies?: number;
  floors?: number;
  furnishing: PropertySchema["furnishing"];
  parkingSpots?: number;
  hasNaturalLight: boolean;
  hasCrossVentilation: boolean;
  windowCount?: number;
  ventilationType: PropertySchema["ventilationType"];
  ventilationFeatures: string;
  listingType: ListingType | "";
  rentPricePerMonth?: number;
  salePrice?: number;
  securityDeposit?: number;
  maintenanceFee?: number;
  availabilityStatus: PropertySchema["availabilityStatus"];
  amenities: string;
  privateGarden: boolean;
  terrace: boolean;
  lawnAreaSqFt?: number;
};

const toDefaults = (form: FormState): DefaultValues<PropertySchema> => {
  const base: DefaultValues<PropertySchema> = {
    name: form.name,
    description: form.description,
    location: form.location,
    city: form.city,
    pincode: form.pincode,
    address: form.address,
    landmark: form.landmark,
    builtYear: form.builtYear,
    sizeSqFt: form.sizeSqFt,
    lotSizeSqFt: form.lotSizeSqFt,
    bhk: form.bhk,
    bathrooms: form.bathrooms,
    balconies: form.balconies,
    floors: form.floors,
    furnishing: form.furnishing,
    parkingSpots: form.parkingSpots,
    hasNaturalLight: form.hasNaturalLight,
    hasCrossVentilation: form.hasCrossVentilation,
    windowCount: form.windowCount,
    ventilationType: form.ventilationType,
    ventilationFeatures: form.ventilationFeatures,
    rentPricePerMonth: form.rentPricePerMonth,
    salePrice: form.salePrice,
    securityDeposit: form.securityDeposit,
    maintenanceFee: form.maintenanceFee,
    availabilityStatus: form.availabilityStatus,
    amenities: form.amenities,
    privateGarden: form.privateGarden,
    terrace: form.terrace,
    lawnAreaSqFt: form.lawnAreaSqFt,
  };

  if (form.type) base.type = form.type;
  if (form.listingType) base.listingType = form.listingType;

  return base;
};

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (!err || typeof err !== "object") return fallback;

  const response = (err as { response?: { data?: unknown } }).response;
  const data = response?.data;
  if (data && typeof data === "object" && "message" in data) {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }

  return fallback;
};

const PropertiesNew = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const {
    data: currentProperty,
    isLoading: detailLoading,
    error: detailError,
  } = useGetPropertyQuery(id as string, {
    skip: !isEdit || !id,
  });

  const [createProperty] = useCreatePropertyMutation();
  const [updateProperty] = useUpdatePropertyMutation();

  const [form, setForm] = useState<FormState>({
    name: "",
    type: "",
    description: "",
    location: "",
    city: "",
    pincode: "",
    address: "",
    landmark: "",
    builtYear: undefined,
    sizeSqFt: undefined,
    lotSizeSqFt: undefined,
    bhk: undefined,
    bathrooms: undefined,
    balconies: undefined,
    floors: undefined,
    furnishing: "",
    parkingSpots: undefined,
    hasNaturalLight: false,
    hasCrossVentilation: false,
    windowCount: undefined,
    ventilationType: "",
    ventilationFeatures: "",
    listingType: "",
    rentPricePerMonth: undefined,
    salePrice: undefined,
    securityDeposit: undefined,
    maintenanceFee: undefined,
    availabilityStatus: "available",
    amenities: "",
    privateGarden: false,
    terrace: false,
    lawnAreaSqFt: undefined,
  });

  const [images, setImages] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const propertyForm = useForm<PropertySchema>({
    resolver: zodResolver(propertySchema),
    defaultValues: toDefaults(form),
    mode: "onSubmit",
  });

  useEffect(() => {
    if (!isEdit || !currentProperty) return;

    const p = currentProperty as Property;

    const nextForm: FormState = {
      ...form,
      name: p.name || "",
      type: (p.type as PropertyType) || "",
      description: p.description || "",
      location: p.location || "",
      city: p.city || "",
      pincode: p.pincode || "",
      address: p.address || "",
      landmark: p.landmark || "",
      builtYear: p.builtYear,
      sizeSqFt: p.sizeSqFt,
      lotSizeSqFt: p.lotSizeSqFt,
      bhk: p.bhk,
      bathrooms: p.bathrooms,
      balconies: p.balconies,
      floors: p.floors,
      furnishing: p.furnishing || "",
      parkingSpots: p.parkingSpots,
      hasNaturalLight: Boolean(p.hasNaturalLight),
      hasCrossVentilation: Boolean(p.hasCrossVentilation),
      windowCount: p.windowCount,
      ventilationType: p.ventilationType || "",
      ventilationFeatures: (p.ventilationFeatures || []).join(", "),
      listingType: (p.listingType as ListingType) || "",
      rentPricePerMonth: p.rentPricePerMonth,
      salePrice: p.salePrice,
      securityDeposit: p.securityDeposit,
      maintenanceFee: p.maintenanceFee,
      availabilityStatus: p.availabilityStatus || "available",
      amenities: (p.amenities || []).join(", "),
      privateGarden: Boolean(p.privateGarden),
      terrace: Boolean(p.terrace),
      lawnAreaSqFt: p.lawnAreaSqFt,
    };

    setForm(nextForm);
    propertyForm.reset(toDefaults(nextForm));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit, currentProperty]);

  const requiredImages = useMemo(() => {
    if (form.type === "shop" || form.type === "plot") return 2;
    if (form.type) return 6;
    return 0;
  }, [form.type]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = event.target;
    const checked = (event.target as HTMLInputElement).checked;

    setForm((f) => ({
      ...f,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const limit = requiredImages || 6;
    setImages(files.slice(0, limit));
  };

  const canSubmit = () => {
    if (!form.type || !form.city || !form.pincode || !form.location) return false;
    if (!form.sizeSqFt || !form.listingType) return false;

    if (form.listingType === "rent" && !form.rentPricePerMonth) return false;
    if (form.listingType === "sale" && !form.salePrice) return false;
    if (!isEdit && requiredImages > 0 && images.length < requiredImages) return false;

    return true;
  };

  const onSubmit = async (values: PropertySchema) => {
    if (!canSubmit()) return;
    const merged = { ...form, ...values };

    try {
      setSubmitting(true);
      setError(null);
      const fd = new FormData();

      if (merged.name) fd.append("name", merged.name);
      fd.append("type", String(merged.type));
      if (merged.description) fd.append("description", merged.description);

      fd.append("location", merged.location);
      fd.append("city", merged.city);
      fd.append("pincode", merged.pincode);
      if (merged.address) fd.append("address", merged.address);
      if (merged.landmark) fd.append("landmark", merged.landmark);

      // Property specs
      if (merged.builtYear) fd.append("builtYear", String(merged.builtYear));
      fd.append("sizeSqFt", String(merged.sizeSqFt));
      if (merged.lotSizeSqFt) fd.append("lotSizeSqFt", String(merged.lotSizeSqFt));
      if (merged.bhk) fd.append("bhk", String(merged.bhk));
      if (merged.bathrooms) fd.append("bathrooms", String(merged.bathrooms));
      if (merged.balconies) fd.append("balconies", String(merged.balconies));
      if (merged.floors) fd.append("floors", String(merged.floors));
      if (merged.furnishing) fd.append("furnishing", String(merged.furnishing));
      if (merged.parkingSpots) fd.append("parkingSpots", String(merged.parkingSpots));

      // Ventilation
      fd.append("hasNaturalLight", String(!!merged.hasNaturalLight));
      fd.append("hasCrossVentilation", String(!!merged.hasCrossVentilation));
      if (merged.windowCount) fd.append("windowCount", String(merged.windowCount));
      if (merged.ventilationType) fd.append("ventilationType", String(merged.ventilationType));
      if (merged.ventilationFeatures) {
        const features = String(merged.ventilationFeatures)
          .split(",")
          .map((f: string) => f.trim())
          .filter(Boolean);
        features.forEach((f: string) => fd.append("ventilationFeatures[]", f));
      }

      // Listing details
      fd.append("listingType", String(merged.listingType));
      if (merged.listingType === "rent" && merged.rentPricePerMonth) {
        fd.append("rentPricePerMonth", String(merged.rentPricePerMonth));
      }
      if (merged.listingType === "sale" && merged.salePrice) {
        fd.append("salePrice", String(merged.salePrice));
      }
      if (merged.securityDeposit) fd.append("securityDeposit", String(merged.securityDeposit));
      if (merged.maintenanceFee) fd.append("maintenanceFee", String(merged.maintenanceFee));
      if (merged.availabilityStatus) fd.append("availabilityStatus", String(merged.availabilityStatus));

      // Amenities
      if (merged.amenities) {
        const amenitiesList = String(merged.amenities)
          .split(",")
          .map((a: string) => a.trim())
          .filter(Boolean);
        amenitiesList.forEach((a: string) => fd.append("amenities[]", a));
      }

      // Outdoor
      fd.append("privateGarden", String(!!merged.privateGarden));
      fd.append("terrace", String(!!merged.terrace));
      if (merged.lawnAreaSqFt) fd.append("lawnAreaSqFt", String(merged.lawnAreaSqFt));

      if (images.length) {
        images.forEach((file) => fd.append("images", file));
      }

      if (isEdit && id) {
        await updateProperty({ id, body: fd }).unwrap();
        navigate(`/properties/${id}`);
      } else {
        const created = await createProperty(fd).unwrap();
        const createdId = (created as Property | { id?: string } | null | undefined)?.id;
        if (createdId) navigate(`/properties/${createdId}`);
        else navigate("/properties");
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, isEdit ? "Failed to update property" : "Failed to create property"));
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && detailLoading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-10 bg-pearl-bg text-pearl-text">
        Loading propety...
      </main>
    );
  }

  if (isEdit && detailError && !currentProperty) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-10 bg-pearl-bg text-pearl-text">
        Failed to load property details.
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 bg-pearl-bg text-pearl-text">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-pearl-subtle">
          {isEdit ? "Edit listing" : "New listing"}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl py-2 bg-gradient-to-r from-pearl-text to-pearl-subtle bg-clip-text text-transparent">
          {isEdit ? "Edit Property" : "Create Property"}
        </h1>
        <p className="text-sm text-pearl-subtle mt-3 max-w-2xl">
          {isEdit
            ? "Update the property details and images. Fields marked with * are required."
            : "Fill in the comprehensive property details to publish a new listing. All fields marked with * are required."}
        </p>
      </header>

      <form
        onSubmit={propertyForm.handleSubmit(onSubmit)}
        className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6"
      >
        <section className="space-y-6">
          <BasicInfoSection
            propertyForm={propertyForm}
            form={form}
            setForm={setForm}
            propertyTypes={propertyTypes}
            listingTypes={listingTypes}
          />

          <LocationSection propertyForm={propertyForm} setForm={setForm} />
 
          <SpecsSection
            propertyForm={propertyForm}
            setForm={setForm}
            furnishingTypes={furnishingTypes}
          />
 
          <VentilationSection
            propertyForm={propertyForm}
            setForm={setForm}
            ventilationTypes={ventilationTypes}
          />
 
          <PricingSection
            propertyForm={propertyForm}
            setForm={setForm}
            availabilityStatuses={availabilityStatuses}
            listingType={form.listingType}
          />
 
          <AmenitiesSection propertyForm={propertyForm} setForm={setForm} />
 
          <OutdoorSection propertyForm={propertyForm} setForm={setForm} />

          <ImagesSection
            isEdit={isEdit}
            requiredImages={requiredImages}
            images={images}
            onFiles={handleFiles}
            error={error}
          />
        </section>

        <SidebarSummary
          form={form}
          isEdit={isEdit}
          submitting={submitting}
          canSubmit={canSubmit}
        />
      </form>
    </main>
  );
};

export default PropertiesNew;
