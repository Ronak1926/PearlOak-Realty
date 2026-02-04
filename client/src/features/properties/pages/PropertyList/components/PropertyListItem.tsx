import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AreaIcon,
  BathroomIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  ImagePlaceholderIcon,
} from "@/components/icons";
import { formatNumber } from "@/shared/utils";
import type { Property } from "@/shared/types";
import Button from "@/shared/ui/Button";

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
  // const mainImage = property.images?.[0]?.url;
  const images = useMemo(() => property.images || [], [property.images]);
  const photosCount = images.length || 0;
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeImageUrl = images[activeImageIndex]?.url;

  const goPrevImage = () => {
    if (photosCount <= 1) return;
    setActiveImageIndex(
      (prevIndex) => (prevIndex - 1 + photosCount) % photosCount,
    );
  };

  const goNextImage = () => {
    if (photosCount <= 1) return;
    setActiveImageIndex((prevIndex) => (prevIndex + 1) % photosCount);
  };

  return (
    <div className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-80 w-full p-4">
          <div className="relative w-full h-48 md:h-40 rounded-xl overflow-hidden bg-pearl-surface border border-pearl-border">
            <Link
              to={`/properties/${property._id}`}
              className="block w-full h-full"
            >
              {activeImageUrl ? (
                <img
                  src={activeImageUrl}
                  alt={property.name || property.type}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-pearl-surface">
                  <ImagePlaceholderIcon className="w-16 h-16 text-pearl-border" />
                </div>
              )}
            </Link>

            {photosCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    goPrevImage();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    goNextImage();
                  }}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>

                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setActiveImageIndex(idx);
                      }}
                      aria-label={`Go to photo ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeImageIndex
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/60 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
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

            <Button
              variant="outline"
              size="sm"
              onClick={onToggleLike}
              disabled={likeBusy}
              aria-label={isLiked ? "Unlike" : "Like"}
              className="shrink-0"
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
            </Button>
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
              <Button asChild>
                <Link to={`/properties/${property._id}`}>Contact Owner</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to={`/properties/${property._id}`}>Ask Society Name</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListItem;
