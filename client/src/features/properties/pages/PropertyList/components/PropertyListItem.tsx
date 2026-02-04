import React from "react";
import { Link } from "react-router-dom";
import {
  AreaIcon,
  BathroomIcon,
  HeartIcon,
  ImagePlaceholderIcon,
} from "@/components/icons";
import { formatNumber } from "@/shared/utils";
import type { Property } from "@/shared/types";

type Props = {
  property: Property;
  formattedPrice: string;
  fullAddress: string;
  isLiked: boolean;
  likesCount: number;
  likeBusy: boolean;
  onToggleLike: () => void;
};

const PropertyListItem: React.FC<Props> = ({
  property,
  formattedPrice,
  fullAddress,
  isLiked,
  likesCount,
  likeBusy,
  onToggleLike,
}) => {
  const mainImage = property.images?.[0]?.url;
  const photosCount = property.images?.length || 0;

  return (
    <div className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-80 w-full p-4">
          <div className="relative w-full h-48 md:h-40 rounded-xl overflow-hidden bg-pearl-surface border border-pearl-border">
            <Link to={`/properties/${property._id}`} className="block w-full h-full">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={property.name || property.type}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-pearl-surface">
                  <ImagePlaceholderIcon className="w-16 h-16 text-pearl-border" />
                </div>
              )}
            </Link>

            {photosCount > 0 && (
              <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-md">
                {photosCount}+ Photos
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 px-4 pb-4 md:py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-pearl-text line-clamp-1">
                {property.name ||
                  `${property.type.charAt(0).toUpperCase() + property.type.slice(1)} Property`}
              </h3>
              <p className="text-sm text-pearl-subtle line-clamp-1 mt-1">
                {fullAddress}
              </p>
              <p className="text-xs text-pearl-subtle mt-2 capitalize">
                {property.type} for {property.listingType}
              </p>
            </div>

            <button
              onClick={onToggleLike}
              disabled={likeBusy}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn transition-colors"
              aria-label={isLiked ? "Unlike" : "Like"}
            >
              <HeartIcon
                filled={isLiked}
                className={
                  isLiked ? "text-red-500 w-5 h-5" : "text-pearl-text w-5 h-5"
                }
              />
              <span className="text-xs text-pearl-subtle">
                {formatNumber(likesCount)}
              </span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {property.furnishing && (
              <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
                <p className="text-[11px] text-pearl-subtle">FURNISHING</p>
                <p className="text-sm font-medium text-pearl-text capitalize">
                  {String(property.furnishing).replace("-", " ")}
                </p>
              </div>
            )}
            {property.bathrooms !== undefined && (
              <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
                <p className="text-[11px] text-pearl-subtle">BATHROOM</p>
                <p className="text-sm font-medium text-pearl-text inline-flex items-center gap-2">
                  <BathroomIcon className="w-4 h-4 text-pearl-subtle" />
                  {property.bathrooms}
                </p>
              </div>
            )}
            <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
              <p className="text-[11px] text-pearl-subtle">AREA</p>
              <p className="text-sm font-medium text-pearl-text inline-flex items-center gap-2">
                <AreaIcon className="w-4 h-4 text-pearl-subtle" />
                {property.sizeSqFt} Sqft
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-pearl-subtle line-clamp-2">
            {property.description || ""}
          </p>
        </div>

        <div className="md:w-64 w-full px-4 pb-4 md:p-4 md:border-l border-pearl-border">
          <div className="flex md:flex-col items-start md:items-stretch justify-between md:justify-start gap-4">
            <div className="text-pearl-text">
              <p className="text-xl font-bold">{formattedPrice}</p>
            </div>

            <div className="flex md:flex-col gap-2 w-full md:w-auto">
              <Link
                to={`/properties/${property._id}`}
                className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors"
              >
                Contact Owner
              </Link>
              <Link
                to={`/properties/${property._id}`}
                className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl border border-pearl-primary text-pearl-primary hover:bg-pearl-primary/10 font-medium transition-colors"
              >
                Ask Society Name
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListItem;
