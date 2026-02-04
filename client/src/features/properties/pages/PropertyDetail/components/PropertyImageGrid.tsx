import React from "react";
import { MenuLinesIcon } from "@/components/icons";

type Props = {
  name?: string;
  type: string;
  primaryImage?: { url: string };
  secondaryImages: { url: string }[];
  openImageGallery: (startIndex: number) => void;
};

const PropertyImageGrid: React.FC<Props> = ({
  name,
  type,
  primaryImage,
  secondaryImages,
  openImageGallery,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-4 gap-3 mb-8 h-[500px]">
        <div
          className="relative col-span-4 lg:col-span-2 lg:row-span-2 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border cursor-pointer group"
          onClick={() => openImageGallery(0)}
        >
          {primaryImage && (
            <>
              <img
                src={primaryImage.url}
                alt={name || type}
                className="w-full h-full object-cover transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
            </>
          )}
        </div>

        {secondaryImages.slice(0, 3).map((img: any, i: number) => (
          <div
            key={i}
            className="relative col-span-2 lg:col-span-1 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border cursor-pointer group"
            onClick={() => openImageGallery(i + 1)}
          >
            <img
              src={img.url}
              alt={name || type}
              className="w-full h-full object-cover transition-transform duration-300"
            />

            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
          </div>
        ))}

        <div
          className="relative col-span-2 lg:col-span-1 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border cursor-pointer group"
          onClick={() => openImageGallery(0)}
        >
          <img
            src={secondaryImages[3]?.url || primaryImage?.url}
            alt="View all photos"
            className="w-full h-full object-cover transition-transform duration-300"
          />

          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>

          <div className="absolute inset-0 flex items-end justify-center p-4">
            <div className="px-4 py-2 rounded-full bg-white text-black text-sm font-medium shadow flex items-center gap-2">
              <MenuLinesIcon className="w-5 h-5" />
              Show all photos
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyImageGrid;
