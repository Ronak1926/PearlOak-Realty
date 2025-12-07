import React, { useEffect, useState } from "react";

import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "./icons";

interface ImageGallaryModalProps {
  images: { url: string }[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export const ImageGallaryModal: React.FC<ImageGallaryModalProps> = ({
  images,
  isOpen,
  onClose,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, currentIndex]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full max-w-7xl max-h-screen p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-8 sm:right-8 z-10 w-12 h-12 rounded-full bg-pearl-card/80 backdrop-blur-md border border-pearl-border hover:bg-pearl-surface transition-all flex items-center justify-center group"
          aria-label="Close gallery"
        >
          <XIcon className="w-6 h-6 text-pearl-text group-hover:text-white transition-colors" />
        </button>

        {/* image container */}
        <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-10 px-4 py-2 rounded-full bg-pearl-card/80 backdrop-blur-md border border-pearl-border">
          <span className="text-sm font-medium text-pearl-text">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        <div className="relative w-full h-full flex items-center justify-center">
          {/* Previous Button */}
          {images.length > 1 && (
            <button
              onClick={goToPrevious}
              className="absolute left-0 sm:left-4 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-pearl-card/80 backdrop-blur-md border border-pearl-border hover:bg-pearl-surface transition-all flex items-center justify-center group"
              aria-label="Previous image"
            >
              <ChevronLeftIcon className="w-6 h-6 text-pearl-text group-hover:text-white transition-colors" />
            </button>
          )}

          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <img
              src={images[currentIndex].url}
              alt={`Property image ${currentIndex + 1}`}
              className="max-w-full max-h-full object-cover rounded-xl"
            />

            {images.length > 1 && (
              <button
                onClick={goToNext}
                className="absolute right-0 sm:right-4 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-pearl-card/80 backdrop-blur-md border border-pearl-border hover:bg-pearl-surface transition-all flex items-center justify-center group"
                aria-label="Next image"
              >
                <ChevronRightIcon className="w-6 h-6 text-pearl-text group-hover:text-white transition-colors" />
              </button>
            )}
          </div>
        </div>

        {/* image indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-4 py-3 rounded-full bg-pearl-card/80 backdrop-blur-md border border-pearl-border">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`transition-all ${
                  index === currentIndex
                    ? "w-8 h-2 bg-pearl-primary rounded-full"
                    : "w-2 h-2 bg-pearl-subtle/50 hover:bg-pearl-subtle rounded-full"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
