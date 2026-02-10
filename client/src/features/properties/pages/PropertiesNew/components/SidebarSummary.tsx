import React from "react";
import Button from "@/shared/ui/Button";
import type { FormState } from "../PropertiesNew";

type Props = {
  form: Pick<FormState, "type" | "city" | "listingType" | "sizeSqFt" | "bhk">;
  isEdit: boolean;
  submitting: boolean;
  canSubmit: () => boolean;
};

const SidebarSummary: React.FC<Props> = ({
  form,
  isEdit,
  submitting,
  canSubmit,
}) => {
  return (
    <aside className="space-y-6 lg:pt-1">
      <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg sticky top-20">
        <h2 className="font-semibold text-lg mb-4">Summary</h2>
        <p className="text-xs text-pearl-subtle mb-4">
          Review your property details before publishing.
        </p>

        <div className="space-y-3 text-sm border-t border-pearl-border pt-4">
          <div className="flex justify-between">
            <span className="text-pearl-subtle">Type:</span>
            <span className="font-medium capitalize">{form.type || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-pearl-subtle">City:</span>
            <span className="font-medium">{form.city || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-pearl-subtle">Listing:</span>
            <span className="font-medium capitalize">
              {form.listingType || "—"}
            </span>
          </div>
          {form.sizeSqFt && (
            <div className="flex justify-between">
              <span className="text-pearl-subtle">Size:</span>
              <span className="font-medium">{form.sizeSqFt} sq ft</span>
            </div>
          )}
          {form.bhk && (
            <div className="flex justify-between">
              <span className="text-pearl-subtle">BHK:</span>
              <span className="font-medium">{form.bhk} BHK</span>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <Button
            type="submit"
            //  disabled={!canSubmit() || submitting}
            loading={submitting}
            fullWidth
          >
            {isEdit
              ? submitting
                ? "Updating..."
                : "Update Property"
              : submitting
                ? "Creating..."
                : "Create Property"}
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default SidebarSummary;
