import React from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import type { PropertySchema } from "@/shared/validation/propertySchemas";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";

type Props = {
  propertyForm: UseFormReturn<PropertySchema>;
  setForm: React.Dispatch<
    React.SetStateAction<{
      location: string;
      city: string;
      pincode: string;
      landmark: string;
      address: string;
    } & Record<string, any>>
  >;
};

const LocationSection: React.FC<Props> = ({ propertyForm, setForm }) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Location Details</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          name="location"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Location">Location *</FieldLabel>
              <Input
                {...field}
                id="Location"
                placeholder="e.g., Downtown, Suburb"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({ ...prev, location: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="city"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="City">City *</FieldLabel>
              <Input
                {...field}
                id="City"
                placeholder="e.g., Mumbai"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({ ...prev, city: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="pincode"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Pincode">Pincode *</FieldLabel>
              <Input
                {...field}
                id="Pincode"
                placeholder="e.g., 400001"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({ ...prev, pincode: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="landmark"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Landmark">
                Landmark{" "}
                <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Landmark"
                placeholder="e.g., Near City Mall"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({ ...prev, landmark: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="address"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="Address">
                Full Address{" "}
                <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Address"
                placeholder="Complete street address"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({ ...prev, address: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
    </div>
  );
};

export default LocationSection;
