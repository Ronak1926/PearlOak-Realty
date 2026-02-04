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
  ventilationTypes: readonly NonNullable<PropertySchema["ventilationType"]>[];
};

const VentilationSection: React.FC<Props> = ({
  propertyForm,
  setForm,
  ventilationTypes,
}) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Ventilation & Lighting</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          name="hasNaturalLight"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="NaturalLight"
                  checked={!!field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    setForm((prev) => ({
                      ...prev,
                      hasNaturalLight: e.target.checked,
                    }));
                  }}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="NaturalLight"
                  className="text-sm font-medium cursor-pointer"
                >
                  Has Natural Light
                </label>
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="hasCrossVentilation"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border">
                <input
                  type="checkbox"
                  id="CrossVentilation"
                  checked={!!field.value}
                  onChange={(e) => {
                    field.onChange(e.target.checked);
                    setForm((prev) => ({
                      ...prev,
                      hasCrossVentilation: e.target.checked,
                    }));
                  }}
                  className="w-5 h-5 rounded border-pearl-border"
                />
                <label
                  htmlFor="CrossVentilation"
                  className="text-sm font-medium cursor-pointer"
                >
                  Has Cross Ventilation
                </label>
              </div>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="windowCount"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="WindowCount">
                Window Count <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="WindowCount"
                type="number"
                placeholder="e.g., 6"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    windowCount: v === "" ? undefined : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="ventilationType"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <CustomSelect
                label="Ventilation Type"
                value={field.value ?? ""}
                onChange={(v) => {
                  field.onChange(v);
                  setForm((prev) => ({ ...prev, ventilationType: v }));
                }}
                options={ventilationTypes}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="ventilationFeatures"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="VentilationFeatures">
                Ventilation Features{" "}
                <span className="text-pearl-muted-text text-xs">(comma-separated, optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="VentilationFeatures"
                placeholder="e.g., Exhaust fans, Air vents, Skylights"
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  setForm((prev) => ({
                    ...prev,
                    ventilationFeatures: e.target.value,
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

export default VentilationSection;
