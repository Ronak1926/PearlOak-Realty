import Button from "@/shared/ui/Button";
import { useMemo, useState } from "react";

export type PostedSince =
  | "today"
  | "yesterday"
  | "lastWeek"
  | "last2Weeks"
  | "last3Weeks"
  | "lastMonth"
  | "last2Months"
  | "last4Months";

export type PropertyFilterState = {
  types: string[];
  listingTypes: ("rent" | "sale")[];
  bhk: number[];
  bathrooms: number[];
  cities: string[];
  furnishings: ("unfurnished" | "semi-furnished" | "fully-furnished")[];
  postedSince?: PostedSince;

  priceMin?: number;
  priceMax?: number;
  rentMin?: number;
  rentMax?: number;
  saleMin?: number;
  saleMax?: number;

  sizeMin?: number;
  sizeMax?: number;

  privateGarden?: boolean;
  terrace?: boolean;
  hasNaturalLight?: boolean;
  hasCrossVentilation?: boolean;

  amenities: string[];
};

export const defaultFilters: PropertyFilterState = {
  types: [],
  listingTypes: [],
  bhk: [],
  bathrooms: [],
  cities: [],
  furnishings: [],
  amenities: [],
};

type Props = {
  value: PropertyFilterState;
  onChange: (next: PropertyFilterState) => void;
  onApply: () => void;
  onClear: () => void;
  totalCount?: number;
  busy?: boolean;
};

const chipBase =
  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition-colors";

const Chip: React.FC<{
  active?: boolean;
  label: string;
  onClick: () => void;
}> = ({ active, label, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${chipBase} ${
        active
          ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
          : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
      }`}
    >
      <span className={active ? "text-pearl-primary" : "text-pearl-subtle"}>
        {active ? "✓" : "+"}
      </span>
      {label}
    </button>
  );
};

const Toggle: React.FC<{
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center justify-between gap-3 py-2">
      <span className="text-sm text-pearl-text">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
        className={`relative w-11 h-6 rounded-full border transition-colors ${
          checked
            ? "bg-pearl-primary/40 border-pearl-primary"
            : "bg-pearl-card border-pearl-border"
        }`}
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-pearl-text transition-all ${
            checked ? "left-5" : "left-1"
          }`}
        />
      </button>
    </label>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  return (
    <div className="py-4 border-b border-pearl-border">
      <h3 className="text-sm font-semibold text-pearl-text mb-3">{title}</h3>
      {children}
    </div>
  );
};

const NumberInput: React.FC<{
  value?: number;
  placeholder: string;
  onChange: (v?: number) => void;
}> = ({ value, placeholder, onChange }) => {
  return (
    <input
      inputMode="numeric"
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => {
        const raw = e.target.value;
        if (!raw) {
          onChange(undefined);
          return;
        }
        const n = Number(raw);
        onChange(Number.isFinite(n) ? n : undefined);
      }}
      className="w-full rounded-lg border border-pearl-border bg-pearl-card px-3 py-2 text-sm text-pearl-text placeholder:text-pearl-subtle focus:outline-none focus:ring-2 focus:ring-pearl-primary"
    />
  );
};

const PropertyFilters: React.FC<Props> = ({
  value,
  onChange,
  onApply,
  onClear,
  totalCount,
  busy,
}) => {
  const [toast, setToast] = useState<string | null>(null);

  const typeOptions = useMemo(
    () => ["bungalow", "flat", "villa", "commercial", "shop", "plot"],
    [],
  );

  const listingOptions = useMemo(() => ["rent", "sale"], []);

  const cityOpions = useMemo(
    () => [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Gandhinagar",
      "Mumbai",
      "Pune",
      "Delhi",
    ],
    [],
  );

  const furnishingOptions = useMemo(
    () => [
      { label: "Furnished", value: "fully-furnished" as const },
      { label: "Semi-Furnished", value: "semi-furnished" as const },
      { label: "Unfurnished", value: "unfurnished" as const },
    ],
    [],
  );

  const amenitiesOptions = useMemo(
    () => [
      "Reserved Parking",
      "Piped Gas",
      "Lift",
      "Park",
      "Power Back Up",
      "Kids play area",
    ],
    [],
  );

  const postedOptions = useMemo(
    () =>
      [
        { label: "All", value: undefined },
        { label: "Yesterday", value: "yesterday" as const },
        { label: "Last Week", value: "lastWeek" as const },
        { label: "Last 2 Weeks", value: "last2Weeks" as const },
        { label: "Last 3 Weeks", value: "last3Weeks" as const },
        { label: "Last Month", value: "lastMonth" as const },
        { label: "Last 2 Months", value: "last2Months" as const },
        { label: "Last 4 Months", value: "last4Months" as const },
      ] as { label: string; value?: PostedSince }[],
    [],
  );

  const toggleInArray = <T,>(arr: T[], v: T) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  const set = (patch: Partial<PropertyFilterState>) => {
    onChange({
      ...value,
      ...patch,
    });
  };

  const apply = () => {
    onApply();
  };

  return (
    <div className="relative">
      {toast ? (
        <div className="absolute -top-14 left-0 right-0 flex justify-center">
          <div className="bg-black/80 text-white text-sm px-4 py-2 rounded-lg">
            {toast}
          </div>
        </div>
      ) : null}

      <div className="bg-pearl-card border border-pearl-border rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-pearl-border flex items-center justify-between">
          <div className="text-sm font-semibold text-pearl-text">Filters</div>
          <button
            type="button"
            onClick={onClear}
            className="text-sm text-pearl-primary hover:underline"
          >
            Clear All
          </button>
        </div>

        <div className="p-4 max-h-[70vh] overflow-auto">
          <Section title="Budget (₹)">
            <div className="grid grid-cols-2 gap-3">
              <NumberInput
                value={value.priceMin}
                placeholder="Min"
                onChange={(v) => set({ priceMin: v })}
              />
              <NumberInput
                value={value.priceMax}
                placeholder="Max"
                onChange={(v) => set({ priceMax: v })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <NumberInput
                value={value.rentMin}
                placeholder="rent Min"
                onChange={(v) => set({ rentMin: v })}
              />
              <NumberInput
                value={value.rentMax}
                placeholder="rent Max"
                onChange={(v) => set({ rentMax: v })}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <NumberInput
                value={value.saleMin}
                placeholder="sale Min"
                onChange={(v) => set({ saleMin: v })}
              />
              <NumberInput
                value={value.saleMax}
                placeholder="sale Max"
                onChange={(v) => set({ saleMax: v })}
              />
            </div>
          </Section>

          <Section title="Property Type">
            <div className="flex flex-wrap gap-2">
              {typeOptions.map((t) => (
                <Chip
                  key={t}
                  label={t.charAt(0).toUpperCase() + t.slice(1)}
                  active={value.types.includes(t)}
                  onClick={() => set({ types: toggleInArray(value.types, t) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Listing Type">
            <div className="flex flex-wrap gap-2">
              {listingOptions.map((t) => (
                <Chip
                  key={t}
                  label={t === "rent" ? "Rent" : "Sale"}
                  active={value.listingTypes.includes(t as "rent" | "sale")}
                  onClick={() =>
                    set({
                      listingTypes: toggleInArray(
                        value.listingTypes,
                        t as "rent" | "sale"
                      ),
                    })
                  }
                />
              ))}
            </div>
          </Section>

          <Section title="City">
            <div className="flex flex-wrap gap-2">
              {cityOpions.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  active={value.cities.includes(c)}
                  onClick={() =>
                    set({ cities: toggleInArray(value.cities, c) })
                  }
                />
              ))}
            </div>
          </Section>

          <Section title="BHK">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <Chip
                  key={n}
                  label={`${n}`}
                  active={value.bhk.includes(n)}
                  onClick={() => set({ bhk: toggleInArray(value.bhk, n) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Bathrooms">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <Chip
                  key={n}
                  label={`${n}+`}
                  active={value.bathrooms.includes(n)}
                  onClick={() =>
                    set({ bathrooms: toggleInArray(value.bathrooms, n) })
                  }
                />
              ))}
            </div>
          </Section>

          <Section title="Covered Area (sqft)">
            <div className="grid grid-cols-2 gap-3">
              <NumberInput
                value={value.sizeMin}
                placeholder="Min"
                onChange={(v) => set({ sizeMin: v })}
              />
              <NumberInput
                value={value.sizeMax}
                placeholder="Max"
                onChange={(v) => set({ sizeMax: v })}
              />
            </div>
          </Section>

          <Section title="Posted Since">
            <div className="flex flex-wrap gap-2">
              {postedOptions.map((opt) => (
                <Chip
                  key={opt.label}
                  label={opt.label}
                  active={value.postedSince === opt.value}
                  onClick={() => set({ postedSince: opt.value })}
                />
              ))}
            </div>
          </Section>

           <Section title="Furnishingg">
            <div className="flex flex-wrap gap-2">
              {furnishingOptions.map((opt) => (
                <Chip
                  key={opt.label}
                  label={opt.label}
                  active={value.furnishings.includes(opt.value)}
                  onClick={() => set({ 
                    furnishings: toggleInArray(value.furnishings, opt.value)
                   })}
                />
              ))}
            </div>
          </Section>

          <Section title="Amenities">
            <div className="grid grid-cols-2 gap-2">
              {amenitiesOptions.map((a) => {
                const checked = value.amenities.includes(a);
                return (
                  <label
                    key={a}
                    className="flex items-center gap-2 text-sm text-pearl-text"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        set({ amenities: toggleInArray(value.amenities, a) })
                      }
                      className="accent-pearl-primary"
                    />
                    <span className="text-pearl-subtle">{a}</span>
                  </label>
                );
              })}
            </div>
          </Section>

          <Section title="More">
            <Toggle
              label="Private Garden"
              checked={Boolean(value.privateGarden)}
              onChange={(v) => set({ privateGarden: v })}
            />
            <Toggle
              label="Terrace"
              checked={Boolean(value.terrace)}
              onChange={(v) => set({ terrace: v })}
            />
            <Toggle
              label="Natural Light"
              checked={Boolean(value.hasNaturalLight)}
              onChange={(v) => set({ hasNaturalLight: v })}
            />
            <Toggle
              label="Cross Ventilation"
              checked={Boolean(value.hasCrossVentilation)}
              onChange={(v) => set({ hasCrossVentilation: v })}
            />
          </Section>
        </div>

        <div className="p-4 border-t border-pearl-border flex items-center justify-between">
          <button
            type="button"
            onClick={onClear}
            className="text-sm text-pearl-subtle hover:text-pearl-text"
          >
            Clear All
          </button>
          <Button onClick={apply} loading={busy} loadingText="Loading...">
            {typeof totalCount === "number"
              ? `View ${totalCount} Properties`
              : "Done"}
          </Button>
        </div>
      </div>
    </div>
  );
};
export default PropertyFilters;
