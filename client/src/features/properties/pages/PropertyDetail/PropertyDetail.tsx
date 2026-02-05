import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import CircularProgress from "@mui/material/CircularProgress";
import { formatNumber } from "@/shared/utils";
import type { LikeBy, Property } from "@/shared/types";

import ConfirmModal from "@/components/ConfirmModal";

import PropertyHeader from "./components/PropertyHeader";
import PropertyImageGrid from "./components/PropertyImageGrid";
import PropertyMainContent from "./components/PropertyMainContent";
import PropertySidebar from "./components/PropertySidebar";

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

  const getLikeId = (like: LikeBy): string =>
    typeof like === "string" ? like : String(like?._id);

  const likeBusy = likeLoading || unlikeLoading;
  const handleConfirmDelete = async () => {
    if (!id) return;
    try {
      await deleteProperty(id).unwrap();
      setDeleteOpen(false);
      navigate("/properties");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? ((err as { data?: unknown }).data &&
              typeof (err as { data?: unknown }).data === "object" &&
              (err as { data?: unknown }).data &&
              "message" in ((err as { data?: unknown }).data as object)
              ? (((err as { data?: unknown }).data as { message?: unknown }).message as unknown)
              : undefined)
          : undefined;
      alert(typeof message === "string" && message ? message : "Failed to delete property");
    }
  };

  const handleToggleLike = async () => {
    if (!id) return;
    if (!currentUser?._id) {
      navigate("/signin");
      return;
    }
    try {
      if (isLikeByCurrentUser) {
        await unlikeProperty(id).unwrap();
      } else {
        await likeProperty(id).unwrap();
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? ((err as { data?: unknown }).data &&
              typeof (err as { data?: unknown }).data === "object" &&
              (err as { data?: unknown }).data &&
              "message" in ((err as { data?: unknown }).data as object)
              ? (((err as { data?: unknown }).data as { message?: unknown })
                  .message as unknown)
              : undefined)
          : undefined;
      alert(
        typeof message === "string" && message
          ? message
          : "Failed to update like"
      );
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

  const property = data as Property;
  const isOwner = Boolean(
    currentUser?._id &&
      property.owner?._id &&
      String(currentUser._id) === String(property.owner._id)
  );

  const likeBy = property.likesBy || [];
  const likesCount = likeBy.length;
  const isLikeByCurrentUser = Boolean(
    currentUser?._id &&
      likeBy.some((userId) => getLikeId(userId) === String(currentUser?._id))
  );

  const images = property.images || [];
  const primaryImage = images[0];
  const secondaryImages = images.slice(1, 5);
  const listedDate = property.createdAt ? new Date(property.createdAt) : null;

  const openImageGallery = (startIndex: number) => {
    navigate(`/properties/${id}/photos?start=${startIndex}`);
  };

  return (
    <main className="min-h-screen bg-pearl-bg">
      <PropertyHeader
        data={property}
        likesCountText={formatNumber(likesCount)}
        isLikeByCurrentUser={isLikeByCurrentUser}
        likeBusy={likeBusy}
        onBack={() => navigate(-1)}
        onToggleLike={handleToggleLike}
      />

      <PropertyImageGrid
        name={property.name}
        type={property.type}
        primaryImage={primaryImage}
        secondaryImages={secondaryImages}
        openImageGallery={openImageGallery}
      />

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <PropertyMainContent data={property} listedDate={listedDate} />

          <PropertySidebar
            data={property}
            id={id}
            isOwner={isOwner}
            onEdit={() => navigate(`/properties/${id}/edit`)}
            onDelete={() => setDeleteOpen(true)}
          />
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
