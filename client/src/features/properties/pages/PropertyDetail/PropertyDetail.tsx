import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import CircularProgress from "@mui/material/CircularProgress";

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
      <PropertyHeader
        data={data as any}
        likesCountText={formatNumber(likesCount)}
        isLikeByCurrentUser={isLikeByCurrentUser}
        likeBusy={likeBusy}
        onBack={() => navigate(-1)}
        onToggleLike={handleToggleLike}
      />

      <PropertyImageGrid
        name={(data as any).name}
        type={(data as any).type}
        primaryImage={primaryImage}
        secondaryImages={secondaryImages}
        openImageGallery={openImageGallery}
      />

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <PropertyMainContent data={data as any} listedDate={listedDate} />

          <PropertySidebar
            data={data as any}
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
