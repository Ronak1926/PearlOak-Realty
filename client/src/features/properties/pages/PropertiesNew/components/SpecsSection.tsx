import React from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import type { PropertySchema } from "@/shared/validation/propertySchemas";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import { CustomSelect } from "@/components/CustomSelect";

type Props = {
  propertyForm: UseFormReturn<PropertySchema>;
  setForm: React.Dispatch<React.SetStateAction<any>>;
  furnishingTypes: readonly string[];
};

const SpecsSection: React.FC<Props> = ({
  propertyForm,
  setForm,
  furnishingTypes,
}) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Property Specifications</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Controller
          name="builtYear"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="BuiltYear">
                Built Year <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="BuiltYear"
                type="number"
                placeholder="e.g., 2020"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    builtYear: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="sizeSqFt"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="SizeSqFt">Size (sq ft) *</FieldLabel>
              <Input
                {...field}
                id="SizeSqFt"
                type="number"
                placeholder="e.g., 1200"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    sizeSqFt: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="lotSizeSqFt"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="LotSizeSqFt">
                Lot Size (sq ft) <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="LotSizeSqFt"
                type="number"
                placeholder="e.g., 2000"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    lotSizeSqFt: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="bhk"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="BHK">
                BHK <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="BHK"
                type="number"
                placeholder="e.g., 3"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    bhk: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="bathrooms"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Bathrooms">
                Bathrooms <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Bathrooms"
                type="number"
                placeholder="e.g., 2"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    bathrooms: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="balconies"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Balconies">
                Balconies <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Balconies"
                type="number"
                placeholder="e.g., 2"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    balconies: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="floors"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="Floors">
                Floors <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="Floors"
                type="number"
                placeholder="e.g., 2"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    floors: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="parkingSpots"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="ParkingSpots">
                Parking Spots <span className="text-pearl-muted-text text-xs">(optional)</span>
              </FieldLabel>
              <Input
                {...field}
                id="ParkingSpots"
                type="number"
                placeholder="e.g., 1"
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                onChange={(e) => {
                  field.onChange(e);
                  const v = e.target.value;
                  setForm((prev: any) => ({
                    ...prev,
                    parkingSpots: v === "" ? "" : Number(v),
                  }));
                }}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="furnishing"
          control={propertyForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <CustomSelect
                label="Furnishing"
                value={(field.value as any) ?? ""}
                onChange={(v) => {
                  field.onChange(v);
                  setForm((prev: any) => ({ ...prev, furnishing: v }));
                }}
                options={furnishingTypes as any}
              />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
    </div>
  );
};

export default SpecsSection;
