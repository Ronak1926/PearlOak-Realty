import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCreatePropertyMutation, useGetPropertyQuery, useUpdatePropertyMutation } from "@/features/properties/api/propertyApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { propertySchema, type PropertySchema } from "@/shared/validation/propertySchemas";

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

type FormState = {
  name: string;
  type: PropertyType | "";
  description: string;
  location: string;
  city: string;
  pincode: string;
  address: string;
  landmark: string;
  builtYear: number | "";
  sizeSqFt: number | "";
  lotSizeSqFt: number | "";
  bhk: number | "";
  bathrooms: number | "";
  balconies: number | "";
  floors: number | "";
  furnishing: string | "";
  parkingSpots: number | "";
  hasNaturalLight: boolean;
  hasCrossVentilation: boolean;
  windowCount: number | "";
  ventilationType: string | "";
  ventilationFeatures: string;
  listingType: ListingType | "";
  rentPricePerMonth: number | "";
  salePrice: number | "";
  securityDeposit: number | "";
  maintenanceFee: number | "";
  availabilityStatus: string | "";
  amenities: string;
  privateGarden: boolean;
  terrace: boolean;
  lawnAreaSqFt: number | "";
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
    builtYear: "",
    sizeSqFt: "",
    lotSizeSqFt: "",
    bhk: "",
    bathrooms: "",
    balconies: "",
    floors: "",
    furnishing: "",
    parkingSpots: "",
    hasNaturalLight: false,
    hasCrossVentilation: false,
    windowCount: "",
    ventilationType: "",
    ventilationFeatures: "",
    listingType: "",
    rentPricePerMonth: "",
    salePrice: "",
    securityDeposit: "",
    maintenanceFee: "",
    availabilityStatus: "available",
    amenities: "",
    privateGarden: false,
    terrace: false,
    lawnAreaSqFt: "",
  });

  const [images, setImages] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const propertyForm = useForm<PropertySchema>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      ...form,
      availabilityStatus: form.availabilityStatus || "available",
    } as any,
    mode: "onSubmit",
  });

  useEffect(() => {
    if (!isEdit || !currentProperty) return;

    const nextForm: FormState = {
      ...form,
      name: (currentProperty as any).name || "",
      type: ((currentProperty as any).type as PropertyType) || "",
      description: (currentProperty as any).description || "",
      location: (currentProperty as any).location || "",
      city: (currentProperty as any).city || "",
      pincode: (currentProperty as any).pincode || "",
      address: (currentProperty as any).address || "",
      landmark: (currentProperty as any).landmark || "",
      builtYear: (currentProperty as any).builtYear || "",
      sizeSqFt: (currentProperty as any).sizeSqFt || "",
      lotSizeSqFt: (currentProperty as any).lotSizeSqFt || "",
      bhk: (currentProperty as any).bhk || "",
      bathrooms: (currentProperty as any).bathrooms || "",
      balconies: (currentProperty as any).balconies || "",
      floors: (currentProperty as any).floors || "",
      furnishing: (currentProperty as any).furnishing || "",
      parkingSpots: (currentProperty as any).parkingSpots || "",
      hasNaturalLight: !!(currentProperty as any).hasNaturalLight,
      hasCrossVentilation: !!(currentProperty as any).hasCrossVentilation,
      windowCount: (currentProperty as any).windowCount || "",
      ventilationType: (currentProperty as any).ventilationType || "",
      ventilationFeatures: ((currentProperty as any).ventilationFeatures || []).join(", "),
      listingType: ((currentProperty as any).listingType as ListingType) || "",
      rentPricePerMonth: (currentProperty as any).rentPricePerMonth || "",
      salePrice: (currentProperty as any).salePrice || "",
      securityDeposit: (currentProperty as any).securityDeposit || "",
      maintenanceFee: (currentProperty as any).maintenanceFee || "",
      availabilityStatus: (currentProperty as any).availabilityStatus || "available",
      amenities: ((currentProperty as any).amenities || []).join(", "),
      privateGarden: !!(currentProperty as any).privateGarden,
      terrace: !!(currentProperty as any).terrace,
      lawnAreaSqFt: (currentProperty as any).lawnAreaSqFt || "",
    };

    setForm(nextForm);
    propertyForm.reset(nextForm as any);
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
    const merged = { ...form, ...values } as any;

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
        const createdId = (created as any)?.id;
        if (createdId) navigate(`/properties/${createdId}`);
        else navigate("/properties");
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        (isEdit ? "Failed to update property" : "Failed to create property");
      setError(msg);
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

          <LocationSection propertyForm={propertyForm} setForm={setForm as any} />
 
          <SpecsSection
            propertyForm={propertyForm}
            setForm={setForm as any}
            furnishingTypes={furnishingTypes}
          />
 
          <VentilationSection
            propertyForm={propertyForm}
            setForm={setForm as any}
            ventilationTypes={ventilationTypes}
          />
 
          <PricingSection
            propertyForm={propertyForm}
            setForm={setForm as any}
            availabilityStatuses={availabilityStatuses}
            listingType={form.listingType}
          />
 
          <AmenitiesSection propertyForm={propertyForm} setForm={setForm as any} />
 
          <OutdoorSection propertyForm={propertyForm} setForm={setForm as any} />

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
