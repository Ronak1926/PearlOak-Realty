import React from "react";
import { EditIcon, MailIcon, PhoneIcon } from "@/components/icons";
import Button from "@/shared/ui/Button";
import type { Property } from "@/shared/types";
import { getDisplayName } from "@/shared/utils";

type Props = {
  data: Property;
  id?: string;
  isOwner: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

const PropertySidebar: React.FC<Props> = ({ data, isOwner, onEdit, onDelete }) => {
  return (
    <div className="lg:col-span-1">
      <div className="sticky top-20 space-y-6">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-pearl-border">
            {data.owner?.avatar ? (
              <img
                src={data.owner.avatar}
                alt={data.owner.username}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pearl-primary to-pearl-primaryHover flex items-center justify-center text-pearl-bg font-bold text-xl">
                PO
              </div>
            )}
            <div>
              <p className="font-semibold text-pearl-text">Property Owner</p>
              <p className="text-sm text-pearl-subtle">
                {data.owner?.username
                  ? `Listed By ${getDisplayName(data.owner.username)}`
                  : "Listed By Owner"}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              className="w-full py-3 px-4 rounded-xl font-medium transition-colors normal-case"
              fullWidth
            >
              <MailIcon />
              Send Message
            </Button>
            <button className="w-full py-3 px-4 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn text-pearl-text font-medium transition-colors flex items-center justify-center gap-2">
              <PhoneIcon />
              Call Now
            </button>

            {isOwner && (
              <>
                <button
                  className="w-full py-3 px-4 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn text-pearl-text font-medium transition-colors flex items-center justify-center gap-2"
                  onClick={onEdit}
                >
                  <EditIcon className="w-5 h-5 text-pearl-primary" />
                  Edit Listing
                </button>
                <button
                  className="w-full py-3 px-4 rounded-xl border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-medium transition-colors"
                  onClick={onDelete}
                >
                  Delete Listing
                </button>
              </>
            )}
          </div>
        </div>

        {(data.securityDeposit || data.maintenanceFee) && (
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
            <h3 className="font-semibold text-pearl-text mb-4">Additional Costs</h3>
            <div className="space-y-3">
              {data.securityDeposit && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-pearl-subtle">Security Deposit</span>
                  <span className="font-medium text-pearl-text">
                    ₹{data.securityDeposit.toLocaleString()}
                  </span>
                </div>
              )}
              {data.maintenanceFee && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-pearl-subtle">Maintenance</span>
                  <span className="font-medium text-pearl-text">
                    ₹{data.maintenanceFee.toLocaleString()}/mo
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
          <h3 className="font-semibold text-pearl-text mb-4">Schedule Tour</h3>
          <div>
            <label className="block text-sm font-medium text-pearl-text mb-2">
              Select Date
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-lg bg-pearl-surface border border-pearl-border text-pearl-text focus:outline-none focus:ring-2 focus:ring-pearl-primary transition-all"
            />
          </div>
          <Button
            className="mt-4 w-full py-3 px-4 rounded-xl font-medium transition-colors normal-case"
            fullWidth
          >
            Request Tour
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertySidebar;
