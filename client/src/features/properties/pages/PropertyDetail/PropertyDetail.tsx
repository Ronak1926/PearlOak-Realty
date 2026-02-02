import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import CircularProgress from "@mui/material/CircularProgress";
import {
  BackArrowIcon,
  LocationIcon,
  ShareIcon,
  HeartIcon,
  BedroomIcon,
  BathroomIcon,
  AreaIcon,
  ParkingIcon,
  CheckIcon,
  CloseIcon,
  LightningIcon,
  MailIcon,
  PhoneIcon,
  MenuLinesIcon,
  EditIcon,
} from "@/components/icons";

import ConfirmModal from "@/components/ConfirmModal";

import {
  useGetPropertyQuery,
  useDeletePropertyMutation,
  useLikePropertyMutation,
  useUnlikePropertyMutation,
} from "@/redux/property/propertyApi";

const PropertyDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const {
    data,
    isLoading: detailLoading,
    error,
  } = useGetPropertyQuery(id as string, {
    skip: !id,
  });
  const [deleteProperty, { isLoading: deleteLoading }] =
    useDeletePropertyMutation();

  const [likeProperty, { isLoading: likeLoading }] = useLikePropertyMutation();
  const [unlikeProperty, { isLoading: unlikeLoading }] =
    useUnlikePropertyMutation();
  const isOwner =
    Boolean(currentUser?._id) &&
    Boolean((data as any)?.owner?._id) &&
    String(currentUser?._id) === String((data as any)?.owner?._id);

  const likeBy = ((data as any)?.likesBy as any[]) || [];
  const likesCount = likeBy.length;
  const isLikeByCurrentUser = Boolean(
    currentUser?._id &&
      likeBy.some((userId) => String(userId) === String(currentUser?._id))
  );
  const likeBusy = likeLoading || unlikeLoading;
  const handleConfirmDelete = async () => {
    if (!id) return;
    try {
      await deleteProperty(id).unwrap();
      setDeleteOpen(false);
      navigate("/properties");
    } catch (err: any) {
      alert(err?.data?.message || "Failed to delete property");
    }
  };
  const formatNumber = (num: number): string => {
    if (num < 10000) {
      return num.toLocaleString();
    }
    const units = ["", "K", "M", "B", "T"];
    let unitIndex = 0;
    let scaled = num;

    while (scaled >= 1000 && unitIndex < units.length - 1) {
      scaled /= 1000;
      unitIndex++;
    }
    const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1);

    return `${formatted}${units[unitIndex]}`;
  };

  const handleToggleLike = async () => {
    if (!id) return;
    if (!currentUser?._id) {
      navigate("/signin");
    }
    if (isLikeByCurrentUser) {
      await unlikeProperty(id).unwrap();
    } else {
      await likeProperty(id).unwrap();
    }
  };
  if (detailLoading)
    return (
      <main className="flex items-center justify-center py-12">
        <CircularProgress sx={{ color: "var(--pearl-substle)" }} />
      </main>
    );
  if (error || !data)
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 text-pearl-text">
        {!!error || "Not found"}
      </main>
    );

  const images = (data as any).images || [];
  const primaryImage = images[0];
  const secondaryImages = images.slice(1, 5);
  const listedDate = (data as any).createdAt ? new Date((data as any).createdAt) : null;

  const openImageGallery = (startIndex: number) => {
    navigate(`/properties/${id}/photos?start=${startIndex}`);
  };

  return (
    <main className="min-h-screen bg-pearl-bg">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <button
          onClick={() => navigate(-1)}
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
                  (data as any).listingType === "rent"
                    ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                    : "bg-green-500/10 text-green-500 border border-green-500/20"
                }`}
              >
                For {(data as any).listingType}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  (data as any).availabilityStatus === "available"
                    ? "bg-green-500/10 text-green-500 border border-green-500/20"
                    : (data as any).availabilityStatus === "sold"
                    ? "bg-red-500/10 text-red-500 border border-red-500/20"
                    : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                }`}
              >
                {(data as any).availabilityStatus || "available"}
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-pearl-text mb-3">
              {(data as any).name ||
                `${
                  (data as any).type.charAt(0).toUpperCase() +
                  (data as any).type.slice(1)
                } for ${(data as any).listingType}`}
            </h1>
            <div className="flex items-start gap-2 text-pearl-subtle">
              <LocationIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span className="text-base">
                {(data as any).address || (data as any).location}
                {(data as any).landmark && ` (Near ${(data as any).landmark})`}, {(data as any).city},{" "}
                {(data as any).pincode}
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
              onClick={handleToggleLike}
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
              <span className="text-pearl-subtle text-md">
                {formatNumber(likesCount)}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-8 h-[500px]">
          <div
            className="relative col-span-4 lg:col-span-2 lg:row-span-2 rounded-2xl overflow-hidden bg-pearl-surface border border-pearl-border cursor-pointer group"
            onClick={() => openImageGallery(0)}
          >
            {primaryImage && (
              <>
                <img
                  src={primaryImage.url}
                  alt={(data as any).name || (data as any).type}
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
                alt={(data as any).name || (data as any).type}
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

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-pearl-text">
                  ₹
                  {(data as any).listingType === "rent"
                    ? (data as any).rentPricePerMonth?.toLocaleString()
                    : (data as any).salePrice?.toLocaleString()}
                </span>
                {(data as any).listingType === "rent" && (
                  <span className="text-xl text-pearl-subtle">/month</span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {(data as any).bhk !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <BedroomIcon className="w-6 h-6 text-pearl-text" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {(data as any).bhk}
                      </p>
                      <p className="text-sm text-pearl-subtle">Bedrooms</p>
                    </div>
                  </div>
                )}
                {(data as any).bathrooms !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <BathroomIcon className="w-6 h-6 text-pearl-text" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {(data as any).bathrooms}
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
                    <p className="text-2xl font-semibold text-pearl-text">
                      {(data as any).sizeSqFt}
                    </p>
                    <p className="text-sm text-pearl-subtle">Sq. Ft.</p>
                  </div>
                </div>
                {(data as any).parkingSpots !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pearl-surface border border-pearl-border flex items-center justify-center">
                      <ParkingIcon className="w-6 h-6 text-pearl-text" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-pearl-text">
                        {(data as any).parkingSpots}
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
                {(data as any).description ||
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
                  <span className="font-medium text-pearl-text capitalize">
                    {(data as any).type}
                  </span>
                </div>
                {(data as any).builtYear && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Year Built</span>
                    <span className="font-medium text-pearl-text">
                      {(data as any).builtYear}
                    </span>
                  </div>
                )}
                {(data as any).furnishing && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Furnishing</span>
                    <span className="font-medium text-pearl-text capitalize">
                      {(data as any).furnishing.replace("-", " ")}
                    </span>
                  </div>
                )}
                {(data as any).floors !== undefined && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Total Floors</span>
                    <span className="font-medium text-pearl-text">
                      {(data as any).floors}
                    </span>
                  </div>
                )}
                {(data as any).balconies !== undefined && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Balconies</span>
                    <span className="font-medium text-pearl-text">
                      {(data as any).balconies}
                    </span>
                  </div>
                )}
                {(data as any).lotSizeSqFt && (
                  <div className="flex justify-between py-3 border-b border-pearl-border">
                    <span className="text-pearl-subtle">Lot Size</span>
                    <span className="font-medium text-pearl-text">
                      {(data as any).lotSizeSqFt} sq ft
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

            {((data as any).hasNaturalLight !== undefined ||
              (data as any).hasCrossVentilation !== undefined ||
              (data as any).windowCount !== undefined ||
              (data as any).ventilationType ||
              ((data as any).ventilationFeatures &&
                (data as any).ventilationFeatures.length > 0)) && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Ventilation & Lighting
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {(data as any).hasNaturalLight !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          (data as any).hasNaturalLight
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {(data as any).hasNaturalLight ? (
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
                  {(data as any).hasCrossVentilation !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          (data as any).hasCrossVentilation
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {(data as any).hasCrossVentilation ? (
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
                  {(data as any).windowCount !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-semibold">
                        {(data as any).windowCount}
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Windows
                      </span>
                    </div>
                  )}
                  {(data as any).ventilationType && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                        <LightningIcon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium text-pearl-text capitalize">
                        {(data as any).ventilationType === "both"
                          ? "Mechanical And Natural"
                          : (data as any).ventilationType}{" "}
                        Ventilation
                      </span>
                    </div>
                  )}
                </div>
                {(data as any).ventilationFeatures &&
                  (data as any).ventilationFeatures.length > 0 && (
                    <div className="pt-6 border-t border-pearl-border">
                      <h3 className="text-sm font-medium text-pearl-subtle mb-3">
                        Additional Features
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {(data as any).ventilationFeatures.map(
                          (feature: any, idx: number) => (
                            <span
                              key={idx}
                              className="px-4 py-2 rounded-lg bg-pearl-surface border border-pearl-border text-sm text-pearl-text"
                            >
                              {feature}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
              </div>
            )}

            {((data as any).privateGarden !== undefined ||
              (data as any).terrace !== undefined ||
              (data as any).lawnAreaSqFt !== undefined) && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Outdoor Spaces
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(data as any).privateGarden !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          (data as any).privateGarden
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {(data as any).privateGarden ? (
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
                  {(data as any).terrace !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          (data as any).terrace
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {(data as any).terrace ? (
                          <CheckIcon className="w-5 h-5" />
                        ) : (
                          <CloseIcon className="w-5 h-5" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-pearl-text">
                        Terrace
                      </span>
                    </div>
                  )}
                  {(data as any).lawnAreaSqFt !== undefined && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-pearl-surface border border-pearl-border">
                      <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                        <AreaIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-pearl-text">
                          Lawn Area
                        </span>
                        <p className="text-xs text-pearl-subtle">
                          {(data as any).lawnAreaSqFt} sq ft
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {(data as any).amenities && (data as any).amenities.length > 0 && (
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-pearl-text mb-6">
                  Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(data as any).amenities.map((amenity: any, idx: number) => (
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

          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-pearl-border">
                  {(data as any).owner?.avatar ? (
                    <img
                      src={(data as any).owner.avatar}
                      alt={(data as any).owner.username}
                      className='"w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl"'
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl">
                      PO
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-pearl-text">Property Owner</p>
                    <p className="text-sm text-pearl-subtle">
                      {(data as any).owner?.username
                        ? `Listed By ${(data as any).owner.username}`
                        : "Listed By Owner"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-3 px-4 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors flex items-center justify-center gap-2">
                    <MailIcon />
                    Send Message
                  </button>
                  <button className="w-full py-3 px-4 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn text-pearl-text font-medium transition-colors flex items-center justify-center gap-2">
                    <PhoneIcon />
                    Call Now
                  </button>

                  {isOwner && (
                    <>
                      <button
                        className="w-full py-3 px-4 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn text-pearl-text font-medium transition-colors flex items-center justify-center gap-2"
                        onClick={() => navigate(`/properties/${id}/edit`)}
                      >
                        <EditIcon className="w-5 h-5 text-pearl-primary" />
                        Edit Listing
                      </button>
                      <button
                        className="w-full py-3 px-4 rounded-xl border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-medium transition-colors"
                        onClick={() => setDeleteOpen(true)}
                      >
                        Delete Listing
                      </button>
                    </>
                  )}
                </div>
              </div>

              {(((data as any).securityDeposit || (data as any).maintenanceFee) && (
                <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                  <h3 className="font-semibold text-pearl-text mb-4">Additional Costs</h3>
                  <div className="space-y-3">
                    {(data as any).securityDeposit && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-pearl-subtle">Security Deposit</span>
                        <span className="font-medium text-pearl-text">
                          ₹{(data as any).securityDeposit.toLocaleString()}
                        </span>
                      </div>
                    )}
                    {(data as any).maintenanceFee && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-pearl-subtle">Maintenance</span>
                        <span className="font-medium text-pearl-text">
                          ₹{(data as any).maintenanceFee.toLocaleString()}/mo
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )) as any}

              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
                <h3 className="font-semibold text-pearl-text mb-4">Schedule a Tour</h3>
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

      <ConfirmModal
        open={deleteOpen}
        title="Delete this Listing?"
        description="Are you sure you want to permanently delete this listing? This action cannot be undone!"
        confirmText={deleteLoading ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleteLoading) setDeleteOpen(false);
        }}
      />
    </main>
  );
};

export default PropertyDetail;
