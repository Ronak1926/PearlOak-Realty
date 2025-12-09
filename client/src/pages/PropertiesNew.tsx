import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CustomSelect } from "@/components/CustomSelect";
import {
  useCreatePropertyMutation,
  useGetPropertyQuery,
  useUpdatePropertyMutation,
} from "@/redux/property/propertyApi";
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
type FurnishingType = (typeof furnishingTypes)[number];
type VentilationType = (typeof ventilationTypes)[number];
type AvailabilityStatus = (typeof availabilityStatuses)[number];

interface FormState {
  // Basic info
  name: string;
  type: PropertyType | "";
  description: string;

  // Location
  location: string;
  city: string;
  pincode: string;
  address: string;
  landmark: string;

  // Property specs
  builtYear: number | "";
  sizeSqFt: number | "";
  lotSizeSqFt: number | "";
  bhk: number | "";
  bathrooms: number | "";
  balconies: number | "";
  floors: number | "";
  furnishing: FurnishingType | "";
  parkingSpots: number | "";

  // Ventilation
  hasNaturalLight: boolean;
  hasCrossVentilation: boolean;
  windowCount: number | "";
  ventilationType: VentilationType | "";
  ventilationFeatures: string;

  // Listing details
  listingType: ListingType | "";
  rentPricePerMonth: number | "";
  salePrice: number | "";
  securityDeposit: number | "";
  maintenanceFee: number | "";
  availabilityStatus: AvailabilityStatus | "";

  // Amenities
  amenities: string;

  // Outdoor
  privateGarden: boolean;
  terrace: boolean;
  lawnAreaSqFt: number | "";
}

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

  useEffect(() => {
    if (!isEdit || !currentProperty) return;
    setForm({
      name: currentProperty.name || "",
      type: (currentProperty.type as PropertyType) || "",
      description: currentProperty.description || "",
      location: currentProperty.location || "",
      city: currentProperty.city || "",
      pincode: currentProperty.pincode || "",
      address: currentProperty.address || "",
      landmark: currentProperty.landmark || "",
      builtYear: currentProperty.builtYear || "",
      sizeSqFt: currentProperty.sizeSqFt || "",
      lotSizeSqFt: currentProperty.lotSizeSqFt || "",
      bhk: currentProperty.bhk || "",
      bathrooms: currentProperty.bathrooms || "",
      balconies: currentProperty.balconies || "",
      floors: currentProperty.floors || "",
      furnishing: (currentProperty.furnishing as FurnishingType) || "",
      parkingSpots: currentProperty.parkingSpots || "",
      hasNaturalLight: !!currentProperty.hasNaturalLight,
      hasCrossVentilation: !!currentProperty.hasCrossVentilation,
      windowCount: currentProperty.windowCount || "",
      ventilationType:
        (currentProperty.ventilationType as VentilationType) || "",
      ventilationFeatures: (currentProperty.ventilationFeatures || []).join(
        ", "
      ),
      listingType: (currentProperty.listingType as ListingType) || "",
      rentPricePerMonth: currentProperty.rentPricePerMonth || "",
      salePrice: currentProperty.salePrice || "",
      securityDeposit: currentProperty.securityDeposit || "",
      maintenanceFee: currentProperty.maintenanceFee || "",
      availabilityStatus:
        (currentProperty.availabilityStatus as AvailabilityStatus) ||
        "available",
      amenities: (currentProperty.amenities || []).join(", "),
      privateGarden: !!currentProperty.privateGarden,
      terrace: !!currentProperty.terrace,
      lawnAreaSqFt: currentProperty.lawnAreaSqFt || "",
    });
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
    if (!form.type || !form.city || !form.pincode || !form.location)
      return false;
    if (!form.sizeSqFt || !form.listingType) return false;

    if (form.listingType === "rent" && !form.rentPricePerMonth) return false;
    if (form.listingType === "sale" && !form.salePrice) return false;
    if (!isEdit && requiredImages > 0 && images.length < requiredImages)
      return false;

    return true;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit()) return;
    try {
      setSubmitting(true);
      setError(null);
      const fd = new FormData();

      // Basic info
      if (form.name) fd.append("name", form.name);
      fd.append("type", String(form.type));
      if (form.description) fd.append("description", form.description);

      // Location
      fd.append("location", form.location);
      fd.append("city", form.city);
      fd.append("pincode", form.pincode);
      if (form.address) fd.append("address", form.address);
      if (form.landmark) fd.append("landmark", form.landmark);

      // Property specs
      if (form.builtYear) fd.append("builtYear", String(form.builtYear));
      fd.append("sizeSqFt", String(form.sizeSqFt));
      if (form.lotSizeSqFt) fd.append("lotSizeSqFt", String(form.lotSizeSqFt));
      if (form.bhk) fd.append("bhk", String(form.bhk));
      if (form.bathrooms) fd.append("bathrooms", String(form.bathrooms));
      if (form.balconies) fd.append("balconies", String(form.balconies));
      if (form.floors) fd.append("floors", String(form.floors));
      if (form.furnishing) fd.append("furnishing", form.furnishing);
      if (form.parkingSpots)
        fd.append("parkingSpots", String(form.parkingSpots));

      // Ventilation
      fd.append("hasNaturalLight", String(form.hasNaturalLight));
      fd.append("hasCrossVentilation", String(form.hasCrossVentilation));
      if (form.windowCount) fd.append("windowCount", String(form.windowCount));
      if (form.ventilationType)
        fd.append("ventilationType", form.ventilationType);
      if (form.ventilationFeatures) {
        const features = form.ventilationFeatures
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean);
        features.forEach((f) => fd.append("ventilationFeatures[]", f));
      }

      // Listing details
      fd.append("listingType", String(form.listingType));
      if (form.listingType === "rent" && form.rentPricePerMonth) {
        fd.append("rentPricePerMonth", String(form.rentPricePerMonth));
      }
      if (form.listingType === "sale" && form.salePrice) {
        fd.append("salePrice", String(form.salePrice));
      }
      if (form.securityDeposit)
        fd.append("securityDeposit", String(form.securityDeposit));
      if (form.maintenanceFee)
        fd.append("maintenanceFee", String(form.maintenanceFee));
      if (form.availabilityStatus)
        fd.append("availabilityStatus", form.availabilityStatus);

      // Amenities
      if (form.amenities) {
        const amenitiesList = form.amenities
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean);
        amenitiesList.forEach((a) => fd.append("amenities[]", a));
      }

      // Outdoor
      fd.append("privateGarden", String(form.privateGarden));
      fd.append("terrace", String(form.terrace));
      if (form.lawnAreaSqFt)
        fd.append("lawnAreaSqFt", String(form.lawnAreaSqFt));

      // Images
      if (images.length) {
        images.forEach((file) => fd.append("images", file));
      }

      if (isEdit && id) {
        const updated = await updateProperty({ id, body: fd }).unwrap();
        const updatedId = (updated as any)?._id || id;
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
        onSubmit={submit}
        className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6"
      >
        <section className="space-y-6">
          {/* Basic Information */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="Name"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Property Name{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="name"
                  id="Name"
                  placeholder="e.g., Sunset Villa"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <CustomSelect
                label="Property Type *"
                value={form.type}
                onChange={(v) => setForm((f) => ({ ...f, type: v }))}
                options={propertyTypes}
              />

              <CustomSelect
                label="Listing Type *"
                value={form.listingType}
                onChange={(v) => setForm((f) => ({ ...f, listingType: v }))}
                options={listingTypes}
              />

              <div className="sm:col-span-2">
                <label
                  htmlFor="Description"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Description{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <textarea
                  name="description"
                  id="Description"
                  rows={3}
                  placeholder="Describe the property features, nearby amenities, etc."
                  value={form.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Location Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="Location"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Location *
                </label>
                <input
                  type="text"
                  id="Location"
                  name="location"
                  placeholder="e.g., Downtown, Suburb"
                  value={form.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="City"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  id="City"
                  placeholder="e.g., Mumbai"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="Pincode"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  id="Pincode"
                  placeholder="e.g., 400001"
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="Landmark"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Landmark{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="landmark"
                  id="Landmark"
                  placeholder="e.g., Near City Mall"
                  value={form.landmark}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="Address"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Full Address{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="address"
                  id="Address"
                  placeholder="Complete street address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Property Specifications */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Property Specifications</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="BuiltYear"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Built Year{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="builtYear"
                  id="BuiltYear"
                  placeholder="e.g., 2020"
                  value={form.builtYear}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="SizeSqFt"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Size (sq ft) *
                </label>
                <input
                  type="number"
                  name="sizeSqFt"
                  id="SizeSqFt"
                  placeholder="e.g., 1200"
                  value={form.sizeSqFt}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="LotSizeSqFt"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Lot Size (sq ft){" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="lotSizeSqFt"
                  id="LotSizeSqFt"
                  placeholder="e.g., 2000"
                  value={form.lotSizeSqFt}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="BHK"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  BHK{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="bhk"
                  id="BHK"
                  placeholder="e.g., 3"
                  value={form.bhk}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="Bathrooms"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Bathrooms{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="bathrooms"
                  id="Bathrooms"
                  placeholder="e.g., 2"
                  value={form.bathrooms}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="Balconies"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Balconies{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="balconies"
                  id="Balconies"
                  placeholder="e.g., 2"
                  value={form.balconies}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="Floors"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Floors{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="floors"
                  id="Floors"
                  placeholder="e.g., 2"
                  value={form.floors}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="ParkingSpots"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Parking Spots{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="parkingSpots"
                  id="ParkingSpots"
                  placeholder="e.g., 1"
                  value={form.parkingSpots}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <CustomSelect
                label="Furnishing"
                value={form.furnishing}
                onChange={(v) => setForm((f) => ({ ...f, furnishing: v }))}
                options={furnishingTypes}
              />
            </div>
          </div>

          {/* Ventilation & Lighting */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Ventilation & Lighting</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="NaturalLight"
                  name="hasNaturalLight"
                  checked={form.hasNaturalLight}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="NaturalLight"
                  className="text-sm font-medium cursor-pointer"
                >
                  Has Natural Light
                </label>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="CrossVentilation"
                  name="hasCrossVentilation"
                  checked={form.hasCrossVentilation}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="CrossVentilation"
                  className="text-sm font-medium cursor-pointer"
                >
                  Has Cross Ventilation
                </label>
              </div>

              <div>
                <label
                  htmlFor="WindowCount"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Window Count{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="windowCount"
                  id="WindowCount"
                  placeholder="e.g., 6"
                  value={form.windowCount}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <CustomSelect
                label="Ventilation Type"
                value={form.ventilationType}
                onChange={(v) => setForm((f) => ({ ...f, ventilationType: v }))}
                options={ventilationTypes}
              />

              <div className="sm:col-span-2">
                <label
                  htmlFor="VentilationFeatures"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Ventilation Features{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (comma-separated, optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="ventilationFeatures"
                  id="VentilationFeatures"
                  placeholder="e.g., Exhaust fans, Air vents, Skylights"
                  value={form.ventilationFeatures}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Pricing Details */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Pricing Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {form.listingType === "rent" && (
                <>
                  <div>
                    <label
                      htmlFor="RentPrice"
                      className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                    >
                      Rent (per month) *
                    </label>
                    <input
                      type="number"
                      name="rentPricePerMonth"
                      id="RentPrice"
                      placeholder="e.g., 25000"
                      value={form.rentPricePerMonth}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="SecurityDeposit"
                      className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                    >
                      Security Deposit{" "}
                      <span className="text-pearl-muted-text text-xs">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="number"
                      name="securityDeposit"
                      id="SecurityDeposit"
                      placeholder="e.g., 50000"
                      value={form.securityDeposit}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                    />
                  </div>
                </>
              )}

              {form.listingType === "sale" && (
                <div>
                  <label
                    htmlFor="SalePrice"
                    className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                  >
                    Sale Price *
                  </label>
                  <input
                    type="number"
                    name="salePrice"
                    id="SalePrice"
                    placeholder="e.g., 5000000"
                    value={form.salePrice}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="MaintenanceFee"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Maintenance Fee{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="maintenanceFee"
                  id="MaintenanceFee"
                  placeholder="e.g., 2000"
                  value={form.maintenanceFee}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>

              <CustomSelect
                label="Availability Status"
                value={form.availabilityStatus}
                onChange={(v) =>
                  setForm((f) => ({ ...f, availabilityStatus: v }))
                }
                options={availabilityStatuses}
              />
            </div>
          </div>

          {/* Amenities & Features */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Amenities & Features</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="Amenities"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Amenities{" "}
                  <span className="text-pearl-muted-text text-xs">
                    (comma-separated, optional)
                  </span>
                </label>
                <input
                  type="text"
                  name="amenities"
                  id="Amenities"
                  placeholder="e.g., Swimming pool, Gym, Security, Elevator"
                  value={form.amenities}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Outdoor Spaces */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Outdoor Spaces</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="PrivateGarden"
                  name="privateGarden"
                  checked={form.privateGarden}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="PrivateGarden"
                  className="text-sm font-medium cursor-pointer"
                >
                  Private Garden
                </label>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="Terrace"
                  name="terrace"
                  checked={form.terrace}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="Terrace"
                  className="text-sm font-medium cursor-pointer"
                >
                  Terrace
                </label>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="LawnArea"
                  className="block text-sm mb-1.5 text-pearl-subtle font-medium"
                >
                  Lawn Area (sq ft){" "}
                  <span className="text-pearl-muted-text text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="number"
                  name="lawnAreaSqFt"
                  id="LawnArea"
                  placeholder="e.g., 500"
                  value={form.lawnAreaSqFt}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-semibold text-lg">Property Images</h2>
            </div>

            <div className="space-y-3">
              <label
                htmlFor="Images"
                className="block text-sm text-pearl-subtle font-medium"
              >
                {isEdit
                  ? (() => {
                      const existing = currentProperty?.images?.length || 0;
                      const total = existing + images.length;
                      const required = requiredImages || (form.type ? 6 : 0);
                      return `Upload Images (${total}/${required}) required`;
                    })()
                  : `Upload Images (${images.length}/${requiredImages} required)`}
              </label>
              <div className="relative">
                <input
                  id="Images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFiles}
                  className="block w-full text-sm text-pearl-subtle file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:bg-pearl-primary file:text-pearl-bg file:font-medium file:hover:bg-pearl-primaryHover file:transition-colors cursor-pointer"
                />
              </div>
              {images.length > 0 && (
                <p className="text-xs text-pearl-subtle mt-2">
                  {images.length} image{images.length !== 1 ? "s" : ""} selected
                </p>
              )}
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
          </div>
        </section>

        {/* Sidebar */}
        <aside className="space-y-6 lg:pt-1">
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg sticky top-20">
            <h2 className="font-semibold text-lg mb-4">Summary</h2>
            <p className="text-xs text-pearl-subtle mb-4">
              Review your property details before publishing.
            </p>

            <div className="space-y-3 text-sm border-t border-pearl-border pt-4">
              <div className="flex justify-between">
                <span className="text-pearl-subtle">Type:</span>
                <span className="font-medium capitalize">
                  {form.type || "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-pearl-subtle">City:</span>
                <span className="font-medium">{form.city || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pearl-subtle">Listing:</span>
                <span className="font-medium capitalize">
                  {form.listingType || "—"}
                </span>
              </div>
              {form.sizeSqFt && (
                <div className="flex justify-between">
                  <span className="text-pearl-subtle">Size:</span>
                  <span className="font-medium">{form.sizeSqFt} sq ft</span>
                </div>
              )}
              {form.bhk && (
                <div className="flex justify-between">
                  <span className="text-pearl-subtle">BHK:</span>
                  <span className="font-medium">{form.bhk} BHK</span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                disabled={!canSubmit() || submitting}
                className="w-full px-6 py-3 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isEdit
                  ? submitting
                    ? "Editing..."
                    : "Edit Property"
                  : submitting
                  ? "Creating..."
                  : "Create Property"}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full px-6 py-3 rounded-full border-2 border-pearl-border hover:bg-pearl-mutedHover text-sm font-medium transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </aside>
      </form>
    </main>
  );
};

export default PropertiesNew;
