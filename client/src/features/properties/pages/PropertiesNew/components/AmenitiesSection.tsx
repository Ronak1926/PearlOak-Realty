import React from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import type { PropertySchema } from "@/shared/validation/propertySchemas";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import type { FormState } from "../PropertiesNew";

type Props = {
  propertyForm: UseFormReturn<PropertySchema>;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
};

const AmenitiesSection: React.FC<Props> = ({ propertyForm, setForm }) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Amenities & Features</h2>
      </div>

      <Controller
        name="amenities"
        control={propertyForm.control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="Amenities">
              Amenities <span className="text-pearl-muted-text text-xs">(comma-separated, optional)</span>
            </FieldLabel>
            <Input
              {...field}
              id="Amenities"
              placeholder="e.g., Swimming pool, Gym, Security, Elevator"
              aria-invalid={fieldState.invalid}
              onChange={(e) => {
                field.onChange(e);
                setForm((prev) => ({ ...prev, amenities: e.target.value }));
              }}
            />
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </div>
  );
};

export default AmenitiesSection;
