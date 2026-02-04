import React from "react";
import {
  AreaIcon,
  BathroomIcon,
  BedroomIcon,
  CheckIcon,
  CloseIcon,
  LightningIcon,
  ParkingIcon,
} from "@/components/icons";
import type { Property } from "@/shared/types";

type Props = {
  data: Property;
  listedDate: Date | null;
};

const PropertyMainContent: React.FC<Props> = ({ data, listedDate }) => {
  return (
    <div className="lg:col-span-2 space-y-8">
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
                <BedroomIcon className="w-6 h-6 text-pearl-text" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-pearl-text">{data.bhk}</p>
                <p className="text-sm text-pearl-subtle">Bedrooms</p>
              </div>
            </div>
          )}
          {data.bathrooms !== undefined && (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                <BathroomIcon className="w-6 h-6 text-pearl-text" />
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
              <AreaIcon className="w-6 h-6 text-pearl-text" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-pearl-text">{data.sizeSqFt}</p>
              <p className="text-sm text-pearl-subtle">Sq. Ft.</p>
            </div>
          </div>
          {data.parkingSpots !== undefined && (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                <ParkingIcon className="w-6 h-6 text-pearl-text" />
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

      <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-pearl-text mb-4">
          About this property
        </h2>
        <p className="text-pearl-subtle leading-relaxed whitespace-pre-line">
          {data.description ||
            "This is a well-maintained property with great natural light and convenient access to nearby amenities."}
        </p>
      </div>

      <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-pearl-text mb-6">
          Property Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
          <div className="flex justify-between py-3 border-b border-pearl-border">
            <span className="text-pearl-subtle">Property Type</span>
            <span className="font-medium text-pearl-text capitalize">{data.type}</span>
          </div>
          {data.builtYear && (
            <div className="flex justify-between py-3 border-b border-pearl-border">
              <span className="text-pearl-subtle">Year Built</span>
              <span className="font-medium text-pearl-text">{data.builtYear}</span>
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
              <span className="font-medium text-pearl-text">{data.floors}</span>
            </div>
          )}
          {data.balconies !== undefined && (
            <div className="flex justify-between py-3 border-b border-pearl-border">
              <span className="text-pearl-subtle">Balconies</span>
              <span className="font-medium text-pearl-text">{data.balconies}</span>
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

      {(data.hasNaturalLight !== undefined ||
        data.hasCrossVentilation !== undefined ||
        data.windowCount !== undefined ||
        data.ventilationType ||
        (data.ventilationFeatures && data.ventilationFeatures.length > 0)) && (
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
                  {data.hasNaturalLight ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <CloseIcon className="w-5 h-5" />
                  )}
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
                  {data.hasCrossVentilation ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <CloseIcon className="w-5 h-5" />
                  )}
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
                <span className="text-sm font-medium text-pearl-text">Windows</span>
              </div>
            )}
            {data.ventilationType && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <LightningIcon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-pearl-text capitalize">
                  {data.ventilationType === "both"
                    ? "Mechanical And Natural"
                    : data.ventilationType}{" "}
                  Ventilation
                </span>
              </div>
            )}
          </div>
          {data.ventilationFeatures && data.ventilationFeatures.length > 0 && (
            <div className="pt-6 border-t border-pearl-border">
              <h3 className="text-sm font-medium text-pearl-subtle mb-3">
                Additional Features
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.ventilationFeatures.map((feature: any, idx: number) => (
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
                  {data.privateGarden ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <CloseIcon className="w-5 h-5" />
                  )}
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
                  {data.terrace ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <CloseIcon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-sm font-medium text-pearl-text">Terrace</span>
              </div>
            )}
            {data.lawnAreaSqFt !== undefined && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                  <AreaIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-medium text-pearl-text">Lawn Area</span>
                  <p className="text-xs text-pearl-subtle">{data.lawnAreaSqFt} sq ft</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {data.amenities && data.amenities.length > 0 && (
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-pearl-text mb-6">
            Amenities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.amenities.map((amenity, idx: number) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-lg bg-pearl-surface border border-pearl-border"
              >
                <div className="w-8 h-8 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <span className="text-sm text-pearl-text">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyMainContent;
