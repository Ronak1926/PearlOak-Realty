import React from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import { CustomSelect } from "@/components/CustomSelect";
import type { PropertySchema } from "@/shared/validation/propertySchemas";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import type { FormState } from "../PropertiesNew";

type Props = {
  propertyForm: UseFormReturn<PropertySchema>;
  form: Pick<FormState, "name" | "type" | "listingType" | "description">;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  propertyTypes: readonly PropertySchema["type"][];
  listingTypes: readonly PropertySchema["listingType"][];
};

const BasicInfoSection: React.FC<Props> = ({
  propertyForm,
  form,
  setForm,
  propertyTypes,
  listingTypes,
}) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Basic Information</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          name="name"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="Name">
                Property Name{" "}
                <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Name"
                placeholder="e.g., Sunset Villa"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((f) => ({ ...f, name: e.target.value }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="type"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <CustomSelect
                label="Property Type *"
                value={field.value ?? form.type}
                onChange={(v) => {
                  field.onChange(v);
                  setForm((f) => ({ ...f, type: v }));
                }}
                options={propertyTypes}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="listingType"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <CustomSelect
                label="Listing Type *"
                value={field.value ?? form.listingType}
                onChange={(v) => {
                  field.onChange(v);
                  setForm((f) => ({ ...f, listingType: v }));
                }}
                options={listingTypes}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="Description">
                Description{" "}
                <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <textarea
                id="Description"
                rows={3}
                placeholder="Describe the property features, nearby amenities, etc."
                value={field.value ?? ""}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((f) => ({ ...f, description: e.target.value }));
                }}
                className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all resize-none"
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
    </div>
  );
};

export default BasicInfoSection;
