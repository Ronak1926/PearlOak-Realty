import React from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import type { PropertySchema } from "@/shared/validation/propertySchemas";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import { CustomSelect } from "@/components/CustomSelect";
import type { FormState } from "../PropertiesNew";

type Props = {
  propertyForm: UseFormReturn<PropertySchema>;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  availabilityStatuses: readonly NonNullable<PropertySchema["availabilityStatus"]>[];
  listingType: string;
};

const PricingSection: React.FC<Props> = ({
  propertyForm,
  setForm,
  availabilityStatuses,
  listingType,
}) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Pricing Details</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {listingType === "rent" && (
          <Controller
            name="rentPricePerMonth"
            control={propertyForm.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="RentPrice">Rent (per month) *</FieldLabel>
                <Input
                  {...field}
                  id="RentPrice"
                  type="number"
                  placeholder="e.g., 25000"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  onChange={(e) => {
                    field.onChange(e);
                    const v = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      rentPricePerMonth: v === "" ? undefined : Number(v),
                    }));
                  }}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        )}

        {listingType === "rent" && (
          <Controller
            name="securityDeposit"
            control={propertyForm.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="SecurityDeposit">
                  Security Deposit <span className="text-pearl-muted-text text-xs">(optional)</span>
                </FieldLabel>
                <Input
                  {...field}
                  id="SecurityDeposit"
                  type="number"
                  placeholder="e.g., 50000"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  onChange={(e) => {
                    field.onChange(e);
                    const v = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      securityDeposit: v === "" ? undefined : Number(v),
                    }));
                  }}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        )}

        {listingType === "sale" && (
          <Controller
            name="salePrice"
            control={propertyForm.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="SalePrice">Sale Price *</FieldLabel>
                <Input
                  {...field}
                  id="SalePrice"
                  type="number"
                  placeholder="e.g., 5000000"
                  value={field.value ?? ""}
                  aria-invalid={fieldState.invalid}
                  onChange={(e) => {
                    field.onChange(e);
                    const v = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      salePrice: v === "" ? undefined : Number(v),
                    }));
                  }}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        )}

        <Controller
          name="maintenanceFee"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="MaintenanceFee">
                Maintenance Fee <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="MaintenanceFee"
                type="number"
                placeholder="e.g., 2000"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    maintenanceFee: v === "" ? undefined : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="availabilityStatus"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <CustomSelect
                label="Availability Status"
                value={field.value ?? ""}
                onChange={(v) => {
                  field.onChange(v);
                  setForm((prev) => ({ ...prev, availabilityStatus: v }));
                }}
                options={availabilityStatuses}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
    </div>
  );
};

export default PricingSection;
