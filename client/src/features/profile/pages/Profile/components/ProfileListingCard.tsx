import React, { useMemo, useState } from "react";
import Button from "@/shared/ui/Button";
import type { Property } from "@/shared/types";

import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import ImageScroller from "@/components/ImageScroller";

type Props = {
  property: Property;
  onEdit: (id: string) => void;
  onDelete: (property: Property) => void;
  onView: (id: string) => void;
};

const ProfileListingCard: React.FC<Props> = ({
  property,
  onEdit,
  onDelete,
  onView,
}) => {

  const tag = property.listingType === "rent" ? "For Rent" : "For Sale";

  const price =
    property.listingType === "rent"
      ? property.rentPricePerMonth
      : property.salePrice;
  const formattedPrice = price ? `₹${price.toLocaleString()}` : "Price not set";

  const meta1 = property.address || property.location || "";
  const meta2 = property.sizeSqFt ? `${property.sizeSqFt} Sqft` : "";
  const meta3 = property.bhk ? `${property.bhk} BHK` : "";


  return (
    <div className="rounded-2xl border border-pearl-border bg-pearl-card overflow-hidden">
      <div className="relative h-52">
        <ImageScroller property={property} tag={tag}/>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="font-semibold text-pearl-text line-clamp-1">
              {property.name ||
                `${property.type.charAt(0).toUpperCase() + property.type.slice(1)} Property`}
            </div>
            {meta1 ? (
              <div className="text-sm text-pearl-subtle mt-1 line-clamp-1">
                {meta1}
              </div>
            ) : null}
            {meta2 ? (
              <div className="text-sm text-pearl-subtle">{meta2}</div>
            ) : null}
            {meta3 ? (
              <div className="text-sm text-pearl-subtle">{meta3}</div>
            ) : null}
          </div>
          <div className="font-semibold text-pearl-text shrink-0">
            {formattedPrice}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button variant="secondary" onClick={() => onEdit(property._id)}>
            Edit
          </Button>
          <Button variant="secondary" onClick={() => onDelete(property)}>
            Delete
          </Button>
          <Button onClick={() => onView(property._id)}>View</Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileListingCard;
