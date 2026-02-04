import React from "react";
import { BackArrowIcon, HeartIcon, LocationIcon, ShareIcon } from "@/components/icons";
import type { Property } from "@/shared/types";

type Props = {
  data: Property;
  likesCountText: string;
  isLikeByCurrentUser: boolean;
  likeBusy: boolean;
  onBack: () => void;
  onToggleLike: () => void;
};

const PropertyHeader: React.FC<Props> = ({
  data,
  likesCountText,
  isLikeByCurrentUser,
  likeBusy,
  onBack,
  onToggleLike,
}) => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-pearl-subtle hover:text-pearl-text transition-colors"
        >
          <BackArrowIcon />
          Back to listings
        </button>
      </div>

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
                `${data.type.charAt(0).toUpperCase() + data.type.slice(1)} for ${
                  data.listingType
                }`}
            </h1>
            <div className="flex items-start gap-2 text-pearl-subtle">
              <LocationIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span className="text-base">
                {data.address || data.location}
                {data.landmark && ` (Near ${data.landmark})`}, {data.city}, {" "}
                {data.pincode}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-lg border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text transition-all flex items-center gap-2">
              <ShareIcon />
              Share
            </button>
            <button
              className="px-5 py-2.5 rounded-lg border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text transition-all flex items-center gap-2"
              onClick={onToggleLike}
              disabled={likeBusy}
            >
              <HeartIcon
                filled={isLikeByCurrentUser}
                className={
                  isLikeByCurrentUser
                    ? "text-red-500 w-5 h-5"
                    : "text-pearl-text w-5 h-5"
                }
              />
              <span className="text-pearl-subtle text-md">{likesCountText}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyHeader;
