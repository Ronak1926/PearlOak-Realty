import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ImagePlaceholderIcon,
} from "@/components/icons";
import type { Property } from "@/shared/types";

type Props = {
  property: Property;
  tag?: String;
};

const ImageScroller: React.FC<Props> = ({ property, tag }) => {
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
  useEffect(() => {
    if (photosCount <= 1) return;

    const interval = setInterval(() => {
      setActiveImageIndex((prevIndex) => (prevIndex + 1) % photosCount);
    }, 2000); // 2 seconds

    return () => clearInterval(interval); // cleanup
  }, [photosCount]);
  return (
    <>
      <Link to={`/properties/${property._id}`} className="block w-full h-full">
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

      {tag && (
        <div className="absolute left-3 bottom-3">
          <span className="inline-flex items-center px-2 py-1 rounded-md bg-black/60 border border-white/10 text-xs text-white">
            {tag}
          </span>
        </div>
      )}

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
    </>
  );
};

export default ImageScroller;
