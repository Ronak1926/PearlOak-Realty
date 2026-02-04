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

const OutdoorSection: React.FC<Props> = ({ propertyForm, setForm }) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Outdoor Spaces</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          name="privateGarden"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="PrivateGarden"
                  checked={!!field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    setForm((prev) => ({
                      ...prev,
                      privateGarden: e.target.checked,
                    }));
                  }}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="PrivateGarden"
                  className="text-sm font-medium cursor-pointer"
                >
                  Private Garden
                </label>
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="terrace"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="Terrace"
                  checked={!!field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    setForm((prev) => ({
                      ...prev,
                      terrace: e.target.checked,
                    }));
                  }}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="Terrace"
                  className="text-sm font-medium cursor-pointer"
                >
                  Terrace
                </label>
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="lawnAreaSqFt"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="LawnArea">
                Lawn Area (sq ft) <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="LawnArea"
                type="number"
                placeholder="e.g., 500"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    lawnAreaSqFt: v === "" ? undefined : Number(v),
                  }));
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

export default OutdoorSection;
