import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { persistor, type RootState } from "@/redux/store";
import type { AppDispatch } from "@/redux/store";
import { signOut } from "@/redux/user/userSlice";
import { useNavigate } from "react-router-dom";
import ConfirmModal from "@/components/ConfirmModal";
import type { Property } from "@/shared/types";
import { Persistor } from "redux-persist";
import { propertyApi } from "@/redux/property/propertyApi";
import { userApi } from "@/redux/user/userApi";
import http from "@/lib/http";
import {
  useDeletePropertyMutation,
  useFilterPropertiesQuery,
} from "@/redux/property/propertyApi";
import skyline from "@/images/skyline.png";
import { getDisplayName } from "@/shared/utils";

import ProfileAboutCard from "./components/ProfileAboutCard";
import ProfileHeaderCard from "./components/ProfileHeaderCard";
import ProfileListingsSection from "./components/ProfileListingsSection";
import ChangePasswordModal from "./components/ChangePasswordModal";
import EditProfileModal from "./components/EditProfileModal";

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [confirmType, setConfirmType] = useState<null | "signout">(null);
  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [activeTab, setActiveTab] = useState<
    "listings" | "active" | "sold" | "likes" | "views"
  >("listings");

  const [profileModal, setProfileModal] = useState<null | "edit" | "password">(
    null,
  );

  const { currentUser } = useSelector((state: RootState) => state.user);

  // const name =getDisplayName(currentUser?.username, currentUser?.email) || "User";
  const name =
    currentUser?.fullName ??
    (getDisplayName(currentUser?.username, currentUser?.email) || "User");
  const email = currentUser?.email || "ronak@email.com";
  const avatar =
    currentUser?.avatar ||
    "https://ui-avatars.com/api/?background=111827&color=ffffff&name=Ronak+Patel";

  const tabs = useMemo(
    () => [
      { id: "listings" as const, label: "Listings" },
      { id: "active" as const, label: "Active Listings" },
      { id: "sold" as const, label: "Sold Properties" },
      { id: "likes" as const, label: "Likes" },
      { id: "views" as const, label: "Views" },
    ],
    [],
  );

  const listingQueryArg = useMemo(() => {
    const body: Record<string, unknown> = {
      page: 1,
      limit: 50,
      sortBy: "createdAt",
      sortOrder: "desc",
    };

    if (currentUser?._id) body.owner = currentUser._id;

    if (activeTab === "active") body.availabilityStatuses = ["available"];
    if (activeTab === "sold") body.availabilityStatuses = ["sold"];

    return body;
  }, [activeTab, currentUser?._id]);

  const {
    data: listingsData,
    isLoading: listingsLoading,
    isFetching: listingsFetching,
  } = useFilterPropertiesQuery(listingQueryArg, {
    skip: !currentUser?._id || activeTab === "likes" || activeTab === "views",
  });

  const [deleteProperty, { isLoading: deleteLoading }] =
    useDeletePropertyMutation();

  const listings = useMemo(() => {
    const items = (listingsData?.items ?? []) as Property[];
    return items;
  }, [listingsData]);

  return (
    <div className="min-h-screen bg-pearl-bg text-pearl-text">
      <div className="relative z-0">
        <div
          className="h-[220px] md:h-[280px] bg-cover bg-center"
          style={{ backgroundImage: `url(${skyline})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 md:-mt-20 pb-10 relative z-10">
        <ProfileHeaderCard
          name={name}
          email={email}
          phone={currentUser?.phone}
          avatar={avatar}
          onEditProfile={() => setProfileModal("edit")}
          onChangePassword={() => setProfileModal("password")}
          onLogout={() => setConfirmType("signout")}
        />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6">
          <div className="space-y-6">
            <ProfileAboutCard
              name={name}
              email={email}
              username={currentUser?.username}
              dob={currentUser?.dob}
              bio={currentUser?.bio}
              phone={currentUser?.phone}
              address={currentUser?.address}
            />
          </div>

          <div className="space-y-6">
            <ProfileListingsSection
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              listings={listings}
              loading={Boolean(listingsLoading || listingsFetching)}
              showComingSoon={activeTab === "likes" || activeTab === "views"}
              onEdit={(id) => navigate(`/properties/${id}/edit`)}
              onDelete={(p) => setDeleteTarget(p)}
              onView={(id) => navigate(`/properties/${id}`)}
            />
          </div>
        </div>
      </div>

      <ConfirmModal
        open={!!confirmType}
        title="Logout"
        description="Are you sure you want to logout?"
        confirmText="Logout"
        confirmVariant="primary"
        onCancel={() => setConfirmType(null)}
        onConfirm={async () => {
          try {
            try {
              await http.post("/auth/signout");
            } catch {
              // ignore
            }
            try {
              localStorage.removeItem("token");
            } catch {
              // ignore
            }
            dispatch(propertyApi.util.resetApiState());
            dispatch(userApi.util.resetApiState());
            persistor.pause();
            await persistor.purge();
            await dispatch(signOut());
            navigate("/");
          } catch {
            // ignore
          } finally {
            setConfirmType(null);
          }
        }}
      />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this Listing?"
        description="Are you sure you want to permanently delete this listing? This action cannot be undone!"
        confirmText={deleteLoading ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        confirmVariant="danger"
        onCancel={() => {
          if (!deleteLoading) setDeleteTarget(null);
        }}
        onConfirm={async () => {
          if (!deleteTarget) return;
          try {
            await deleteProperty(deleteTarget._id).unwrap();
            setDeleteTarget(null);
          } catch (err: unknown) {
            const message =
              err && typeof err === "object" && "data" in err
                ? (err as { data?: unknown }).data &&
                  typeof (err as { data?: unknown }).data === "object" &&
                  (err as { data?: unknown }).data &&
                  "message" in ((err as { data?: unknown }).data as object)
                  ? (((err as { data?: unknown }).data as { message?: unknown })
                      .message as unknown)
                  : undefined
                : undefined;
            alert(
              typeof message === "string" && message
                ? message
                : "Failed to delete listing",
            );
          }
        }}
      />
      <EditProfileModal
        open={profileModal === "edit"}
        name={name}
        email={email}
        avatar={avatar}
        onClose={() => setProfileModal(null)}
      />

      <ChangePasswordModal
        open={profileModal === "password"}
        onClose={() => setProfileModal(null)}
      />
    </div>
  );
};

export default Profile;
