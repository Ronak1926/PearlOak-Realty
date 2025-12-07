import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { http } from "@/lib/http";

type Property = {
  _id: string;
  owner?: {
    _id: string;
    username: string;
    avatar?: string;
  };
  name?: string;
  type: string;
  description?: string;
  location: string;
  city: string;
  pincode: string;
  address?: string;
  landmark?: string;
  listingType: "rent" | "sale";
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
  createdAt?: string;
};

const PropertyDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await http.get(`/properties/${id}`);
        setData(res.data?.data || null);
      } catch (e: any) {
        setError(e?.response?.data?.message || "Failed to load property");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 text-pearl-text">
        Loading...
      </main>
    );
  if (error || !data)
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 text-pearl-text">
        {error || "Not found"}
      </main>
    );

  const images = data.images || [];
  const primaryImage = images[0];
  const secondaryImages = images.slice(1, 3);
  const listedDate = data.createdAt ? new Date(data.createdAt) : null;

  return (
    <main className="min-h-screen bg-pearl-bg">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-pearl-subtle hover:text-pearl-text transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to listings
        </button>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  data.listingType === "rent"
                    ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                    : "bg-green-500/10 text-green-500 border border-green-500/20"
                }`}
              >
                For {data.listingType}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  data.availabilityStatus === "available"
                    ? "bg-green-500/10 text-green-500 border border-green-500/20"
                    : data.availabilityStatus === "sold"
                    ? "bg-red-500/10 text-red-500 border border-red-500/20"
                    : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                }`}
              >
                {data.availabilityStatus || "available"}
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-pearl-text mb-3">
              {data.name ||
                `${
                  data.type.charAt(0).toUpperCase() + data.type.slice(1)
                } for ${data.listingType}`}
            </h1>
            <div className="flex items-start gap-2 text-pearl-subtle">
              <svg
                className="w-5 h-5 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-base">
                {data.address || data.location}
                {data.landmark && ` (Near ${data.landmark})`}, {data.city},{" "}
                {data.pincode}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-lg border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text transition-all flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Share
            </button>
            <button className="px-5 py-2.5 rounded-lg border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text transition-all flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              Save
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 gap-3 mb-8 h-[500px]">
          <div className="col-span-4 lg:col-span-2 lg:row-span-2 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border">
            {primaryImage && (
              <img
                src={primaryImage.url}
                alt={data.name || data.type}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {secondaryImages.slice(0, 2).map((img, i) => (
            <div
              key={i}
              className="col-span-2 lg:col-span-1 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border"
            >
              <img
                src={img.url}
                alt={data.name || data.type}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {images.length > 3 && (
            <div className="col-span-2 lg:col-span-1 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border relative">
              <img
                src={images[3]?.url}
                alt={data.name || data.type}
                className="w-full h-full object-cover"
              />
              <button className="absolute inset-0 bg-black/60 hover:bg-black/70 transition-colors flex items-center justify-center text-white font-medium">
                +{images.length - 3} more photos
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Price & Key Stats */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-pearl-text">
                  ₹
                  {data.listingType === "rent"
                    ? data.rentPricePerMonth?.toLocaleString()
                    : data.salePrice?.toLocaleString()}
                </span>
                {data.listingType === "rent" && (
                  <span className="text-xl text-pearl-subtle">/month</span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {data.bhk !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-pearl-text"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {data.bhk}
                      </p>
                      <p className="text-sm text-pearl-subtle">Bedrooms</p>
                    </div>
                  </div>
                )}
                {data.bathrooms !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-pearl-text"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {data.bathrooms}
                      </p>
                      <p className="text-sm text-pearl-subtle">Bathrooms</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-pearl-text"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-pearl-text">
                      {data.sizeSqFt}
                    </p>
                    <p className="text-sm text-pearl-subtle">Sq. Ft.</p>
                  </div>
                </div>
                {data.parkingSpots !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-pearl-text"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {data.parkingSpots}
                      </p>
                      <p className="text-sm text-pearl-subtle">Parking</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-pearl-text mb-4">
                About this property
              </h2>
              <p className="text-pearl-subtle leading-relaxed whitespace-pre-line">
                {data.description ||
                  "This is a well-maintained property with great natural light and convenient access to nearby amenities."}
              </p>
            </div>

            {/* Property Details */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                Property Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                <div className="flex justify-between py-3 border-b border-pearl-border">
                  <span className="text-pearl-subtle">Property Type</span>
                  <span className="font-medium text-pearl-text capitalize">
                    {data.type}
                  </span>
                </div>
                {data.builtYear && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Year Built</span>
                    <span className="font-medium text-pearl-text">
                      {data.builtYear}
                    </span>
                  </div>
                )}
                {data.furnishing && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Furnishing</span>
                    <span className="font-medium text-pearl-text capitalize">
                      {data.furnishing.replace("-", " ")}
                    </span>
                  </div>
                )}
                {data.floors !== undefined && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Total Floors</span>
                    <span className="font-medium text-pearl-text">
                      {data.floors}
                    </span>
                  </div>
                )}
                {data.balconies !== undefined && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Balconies</span>
                    <span className="font-medium text-pearl-text">
                      {data.balconies}
                    </span>
                  </div>
                )}
                {data.lotSizeSqFt && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Lot Size</span>
                    <span className="font-medium text-pearl-text">
                      {data.lotSizeSqFt} sq ft
                    </span>
                  </div>
                )}
                {listedDate && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Listed On</span>
                    <span className="font-medium text-pearl-text">
                      {listedDate.toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Ventilation & Light */}
            {(data.hasNaturalLight !== undefined ||
              data.hasCrossVentilation !== undefined ||
              data.windowCount !== undefined ||
              data.ventilationType ||
              (data.ventilationFeatures &&
                data.ventilationFeatures.length > 0)) && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Ventilation & Lighting
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {data.hasNaturalLight !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          data.hasNaturalLight
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          {data.hasNaturalLight ? (
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          ) : (
                            <path
                              fillRule="evenodd"
                              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          )}
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Natural Light
                      </span>
                    </div>
                  )}
                  {data.hasCrossVentilation !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          data.hasCrossVentilation
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          {data.hasCrossVentilation ? (
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          ) : (
                            <path
                              fillRule="evenodd"
                              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          )}
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Cross Ventilation
                      </span>
                    </div>
                  )}
                  {data.windowCount !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-semibold">
                        {data.windowCount}
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Windows
                      </span>
                    </div>
                  )}
                  {data.ventilationType && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-pearl-text capitalize">
                        {data.ventilationType} Ventilation
                      </span>
                    </div>
                  )}
                </div>
                {data.ventilationFeatures &&
                  data.ventilationFeatures.length > 0 && (
                    <div className="pt-6 border-t border-pearl-border">
                      <h3 className="text-sm font-medium text-pearl-subtle mb-3">
                        Additional Features
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {data.ventilationFeatures.map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 rounded-lg bg-pearl-surface border border-pearl-border text-sm text-pearl-text"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            )}

            {/* Outdoor Spaces */}
            {(data.privateGarden !== undefined ||
              data.terrace !== undefined ||
              data.lawnAreaSqFt !== undefined) && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Outdoor Spaces
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.privateGarden !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          data.privateGarden
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          {data.privateGarden ? (
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          ) : (
                            <path
                              fillRule="evenodd"
                              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          )}
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Private Garden
                      </span>
                    </div>
                  )}
                  {data.terrace !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          data.terrace
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          {data.terrace ? (
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          ) : (
                            <path
                              fillRule="evenodd"
                              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          )}
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Terrace
                      </span>
                    </div>
                  )}
                  {data.lawnAreaSqFt !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                          />
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-pearl-text">
                          Lawn Area
                        </span>
                        <p className="text-xs text-pearl-subtle">
                          {data.lawnAreaSqFt} sq ft
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Amenities */}
            {data.amenities && data.amenities.length > 0 && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg bg-pearl-surface border border-pearl-border"
                    >
                      <div className="w-8 h-8 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-sm text-pearl-text">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Contact Card */}
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-pearl-border">
                  {data.owner?.avatar ? (
                    <img
                      src={data.owner.avatar}
                      alt={data.owner.username}
                      className='"w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl"'
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl">
                      PO
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-pearl-text">
                      Property Owner
                    </p>
                    <p className="text-sm text-pearl-subtle">
                      {data.owner?.username
                        ? `Listed By ${data.owner.username}`
                        : "Listed By Owner"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-3 px-4 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Send Message
                  </button>
                  <button className="w-full py-3 px-4 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn text-pearl-text font-medium transition-colors flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    Call Now
                  </button>
                </div>
              </div>

              {/* Pricing Details */}
              {(data.securityDeposit || data.maintenanceFee) && (
                <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                  <h3 className="font-semibold text-pearl-text mb-4">
                    Additional Costs
                  </h3>
                  <div className="space-y-3">
                    {data.securityDeposit && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-pearl-subtle">
                          Security Deposit
                        </span>
                        <span className="font-medium text-pearl-text">
                          ₹{data.securityDeposit.toLocaleString()}
                        </span>
                      </div>
                    )}
                    {data.maintenanceFee && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-pearl-subtle">
                          Maintenance
                        </span>
                        <span className="font-medium text-pearl-text">
                          ₹{data.maintenanceFee.toLocaleString()}/mo
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Schedule Tour */}
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                <h3 className="font-semibold text-pearl-text mb-4">
                  Schedule a Tour
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 px-3 rounded-lg border-2 border-pearl-primary bg-pearl-primary/10 text-pearl-primary text-sm font-medium">
                      In Person
                    </button>
                    <button className="flex-1 py-2 px-3 rounded-lg border border-pearl-border bg-pearl-surface text-pearl-text text-sm font-medium hover:bg-pearl-mutedBtn transition-colors">
                      Virtual
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-pearl-text mb-2">
                      Select Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2.5 rounded-lg bg-pearl-surface border border-pearl-border text-pearl-text focus:outline-none focus:ring-2 focus:ring-pearl-primary transition-all"
                    />
                  </div>
                  <button className="w-full py-3 px-4 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors">
                    Request Tour
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetail;
