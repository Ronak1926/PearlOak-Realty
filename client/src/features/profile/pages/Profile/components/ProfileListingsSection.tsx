import React from "react";
import Card from "@/shared/ui/Card";
import type { Property } from "@/shared/types";

import ProfileListingCard from "./ProfileListingCard";

type TabId = "listings" | "active" | "sold" | "likes" | "views";

type Props = {
  tabs: { id: TabId; label: string }[];
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
  listings: Property[];
  loading: boolean;
  showComingSoon: boolean;
  onEdit: (id: string) => void;
  onDelete: (p: Property) => void;
  onView: (id: string) => void;
};

const ProfileListingsSection: React.FC<Props> = ({
  tabs,
  activeTab,
  onTabChange,
  listings,
  loading,
  showComingSoon,
  onEdit,
  onDelete,
  onView,
}) => {
  return (
    <Card className="rounded-2xl overflow-hidden">
      <div className="p-4 md:p-5 border-b border-pearl-border">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onTabChange(t.id)}
                className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
                  activeTab === t.id
                    ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                    : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 md:justify-end">
            <button
              type="button"
              className="px-3 py-2 rounded-lg text-sm border border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
            >
              Grid
            </button>
            <button
              type="button"
              className="px-3 py-2 rounded-lg text-sm border border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
            >
              Week
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-5">
        <div className="text-lg font-semibold mb-4">My Listings</div>

        {showComingSoon ? (
          <div className="text-sm text-pearl-subtle">
            This section will be available soon.
          </div>
        ) : loading ? (
          <div className="text-sm text-pearl-subtle">Loading listings...</div>
        ) : listings.length === 0 ? (
          <div className="text-sm text-pearl-subtle">No listings found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {listings.map((property) => (
              <ProfileListingCard
                key={property._id}
                property={property}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProfileListingsSection;
