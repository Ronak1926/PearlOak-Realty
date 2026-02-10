import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useFilterPropertiesQuery,
  useLikePropertyMutation,
  useUnlikePropertyMutation,
} from "@/redux/property/propertyApi";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import Button from "@/shared/ui/Button";
import type { Property } from "@/shared/types";

import PropertyListItem from "./components/PropertyListItem";
import PropertyListItemSkeleton from "./components/PropertyListItemSkeleton";
import PropertyFilters, {
  defaultFilters,
  type PropertyFilterState,
} from "./components/PropertyFilters";

type ActivePopup =
  | null
  | "listingType"
  | "localities"
  | "budget"
  | "propertyType"
  | "bhk"
  | "more";

const toggleInArray = <T,>(arr: T[], v: T) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

const overlayBase = "fixed inset-0 z-50 bg-black/60";

const PopupShell: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => {
  return (
    <div className={overlayBase} onClick={onClose}>
      <div className="hidden md:flex h-full items-center justify-center px-4">
        <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between px-4 py-3 bg-pearl-card border border-pearl-border rounded-t-2xl">
            <div className="text-sm font-semibold text-pearl-text">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-pearl-subtle"
            >
              Close
            </button>
          </div>
          <div className="bg-pearl-bg rounded-b-2xl overflow-hidden">
            {children}
          </div>
        </div>
      </div>

      <div className="md:hidden flex h-full items-end" onClick={onClose}>
        <div
          className="w-full max-h-[92vh] overflow-auto rounded-t-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-3 bg-pearl-card border-b border-pearl-border flex items-center justify-between">
            <div className="text-sm font-semibold text-pearl-text">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-pearl-subtle"
            >
              Close
            </button>
          </div>
          <div className="p-4 bg-pearl-bg">{children}</div>
        </div>
      </div>
    </div>
  );
};

const pillBase =
  "shrink-0 inline-flex items-center gap-2 h-10 rounded-lg bg-pearl-muted-btn text-pearl-text px-4 text-sm border border-pearl-border shadow-card hover:bg-pearl-muted-hover transition-colors";

const Pill: React.FC<{
  label: string;
  active?: boolean;
  count?: number;
  onClick: () => void;
  onClear?: () => void;
}> = ({ label, active, count, onClick, onClear }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${pillBase} ${active ? "ring-2 ring-pearl-primary/25" : ""}`}
    >
      <span className="whitespace-nowrap">{label}</span>
      {typeof count === "number" && count > 0 ? (
        <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-pearl-text text-pearl-bg text-xs">
          {count}
        </span>
      ) : null}
      <span className="text-pearl-muted-text">▾</span>
      {onClear ? (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClear();
          }}
          className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-pearl-border text-pearl-muted-text hover:bg-pearl-surface"
        >
          ×
        </span>
      ) : null}
    </button>
  );
};

const PropertiesList: React.FC = () => {
  const [items, setItems] = useState<Property[]>([]);
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);
  const [filters, setFilters] = useState<PropertyFilterState>(defaultFilters);
  const [activePopup, setActivePopup] = useState<ActivePopup>(null);
  const [draft, setDraft] = useState<PropertyFilterState>(defaultFilters);
  const [toast, setToast] = useState<string | null>(null);

  const buildRequestBody = (f: PropertyFilterState) => {
    const body: Record<string, unknown> = {
      page: 1,
      limit: 50,
      sortBy: "createdAt",
      sortOrder: "desc",
    };

    if (f.types.length) body.types = f.types;
    if (f.listingTypes.length) body.listingTypes = f.listingTypes;
    if (f.bhk.length) body.bhk = f.bhk;
    if (f.bathrooms.length) body.bathrooms = f.bathrooms;
    if (f.cities.length) body.cities = f.cities;
    if (f.furnishings.length) body.furnishings = f.furnishings;
    if (f.amenities.length) body.amenities = f.amenities;
    if (f.postedSince) body.postedSince = f.postedSince;

    if (typeof f.priceMin === "number") body.priceMin = f.priceMin;
    if (typeof f.priceMax === "number") body.priceMax = f.priceMax;
    if (typeof f.rentMin === "number") body.rentMin = f.rentMin;
    if (typeof f.rentMax === "number") body.rentMax = f.rentMax;
    if (typeof f.saleMin === "number") body.saleMin = f.saleMin;
    if (typeof f.saleMax === "number") body.saleMax = f.saleMax;
    if (typeof f.sizeMin === "number") body.sizeMin = f.sizeMin;
    if (typeof f.sizeMax === "number") body.sizeMax = f.sizeMax;

    if (typeof f.privateGarden === "boolean")
      body.privateGarden = f.privateGarden;
    if (typeof f.terrace === "boolean") body.terrace = f.terrace;
    if (typeof f.hasNaturalLight === "boolean")
      body.hasNaturalLight = f.hasNaturalLight;
    if (typeof f.hasCrossVentilation === "boolean")
      body.hasCrossVentilation = f.hasCrossVentilation;

    return body;
  };

  const filterQueryArg = useMemo(
    () => buildRequestBody(filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters],
  );

  const draftPreviewQueryArg = useMemo(
    () => buildRequestBody(draft),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [draft],
  );

  const {
    data: filterData,
    isLoading,
    isFetching,
    error,
  } = useFilterPropertiesQuery(filterQueryArg);

  const {
    data: draftPreviewData,
    isFetching: isDraftPreviewFetching,
    isLoading: isDraftPreviewLoading,
  } = useFilterPropertiesQuery(draftPreviewQueryArg, {
    skip: activePopup !== "more",
  });

  useEffect(() => {
    const nextItems = (filterData?.items ?? []) as Property[];
    setItems(nextItems);

    const metaTotal = filterData?.meta?.total;
    setTotalCount(typeof metaTotal === "number" ? metaTotal : undefined);
  }, [filterData]);

  const openPopup = (key: ActivePopup) => {
    setDraft(filters);
    setActivePopup(key);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const applyDraft = async () => {
    setFilters(draft);
    closePopup();
  };

  const clearAndFetch = (next: PropertyFilterState) => {
    setFilters(next);
    setDraft(next);
  };

  const { currentUser } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();

  const [likeProperty, { isLoading: likeLoading }] = useLikePropertyMutation();
  const [unlikeProperty, { isLoading: unlikeLoading }] =
    useUnlikePropertyMutation();

  const likeBusy = likeLoading || unlikeLoading;

  const budgetLabel = useMemo(() => {
    const min = filters.priceMin;
    const max = filters.priceMax;
    if (typeof min !== "number" && typeof max !== "number") return "Budget";
    const left = typeof min === "number" ? `₹${min.toLocaleString()}` : "Min";
    const right = typeof max === "number" ? `₹${max.toLocaleString()}` : "Max";
    return `${left} - ${right}`;
  }, [filters.priceMin, filters.priceMax]);

  const typeLabel = useMemo(() => {
    if (!filters.types.length) return "Property Type";
    if (filters.types.length === 1) {
      const t = filters.types[0];
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    return `Type (${filters.types.length})`;
  }, [filters.types]);

  const bhkLabel = useMemo(() => {
    if (!filters.bhk.length) return "BHK";
    if (filters.bhk.length === 1) return `${filters.bhk[0]} BHK`;
    return `BHK (${filters.bhk.length})`;
  }, [filters.bhk]);

  const cityLabel = useMemo(() => {
    if (!filters.cities.length) return "City";
    if (filters.cities.length === 1) return filters.cities[0];
    return `City (${filters.cities.length})`;
  }, [filters.cities]);

  const hasAnyMoreFilters =
    Boolean(filters.furnishings.length) ||
    Boolean(filters.amenities.length) ||
    typeof filters.sizeMin === "number" ||
    typeof filters.sizeMax === "number" ||
    typeof filters.privateGarden === "boolean" ||
    typeof filters.terrace === "boolean" ||
    typeof filters.hasNaturalLight === "boolean" ||
    typeof filters.hasCrossVentilation === "boolean" ||
    Boolean(filters.postedSince);

  const hasAnyFilters =
    Boolean(filters.types.length) ||
    Boolean(filters.listingTypes.length) ||
    Boolean(filters.bhk.length) ||
    Boolean(filters.bathrooms.length) ||
    Boolean(filters.cities.length) ||
    typeof filters.priceMin === "number" ||
    typeof filters.priceMax === "number" ||
    typeof filters.rentMin === "number" ||
    typeof filters.rentMax === "number" ||
    typeof filters.saleMin === "number" ||
    typeof filters.saleMax === "number" ||
    hasAnyMoreFilters;

  return (
    <main className="min-h-screen bg-pearl-bg text-pearl-text">
      <div className="sticky top-0 z-30 bg-pearl-card shadow-pearl border-b border-pearl-border">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 overflow-x-auto overflow-y-visible py-0.5 no-scrollbar">
            <Pill
              label={
                filters.listingTypes[0] === "rent"
                  ? "Rent"
                  : filters.listingTypes[0] === "sale"
                    ? "Sale"
                    : "Rent"
              }
              active={Boolean(filters.listingTypes.length)}
              count={filters.listingTypes.length}
              onClick={() => openPopup("listingType")}
              onClear={
                filters.listingTypes.length
                  ? () => clearAndFetch({ ...filters, listingTypes: [] })
                  : undefined
              }
            />
            <Pill
              label={cityLabel === "City" ? "Top Localities" : cityLabel}
              active={Boolean(filters.cities.length)}
              count={
                filters.cities.length > 1 ? filters.cities.length : undefined
              }
              onClick={() => openPopup("localities")}
              onClear={
                filters.cities.length
                  ? () => clearAndFetch({ ...filters, cities: [] })
                  : undefined
              }
            />
            <Pill
              label={budgetLabel}
              active={
                typeof filters.priceMin === "number" ||
                typeof filters.priceMax === "number"
              }
              onClick={() => openPopup("budget")}
              onClear={
                typeof filters.priceMin === "number" ||
                typeof filters.priceMax === "number"
                  ? () =>
                      clearAndFetch({
                        ...filters,
                        priceMin: undefined,
                        priceMax: undefined,
                        rentMin: undefined,
                        rentMax: undefined,
                        saleMin: undefined,
                        saleMax: undefined,
                      })
                  : undefined
              }
            />
            <Pill
              label={typeLabel}
              active={Boolean(filters.types.length)}
              count={
                filters.types.length > 1 ? filters.types.length : undefined
              }
              onClick={() => openPopup("propertyType")}
              onClear={
                filters.types.length
                  ? () => clearAndFetch({ ...filters, types: [] })
                  : undefined
              }
            />
            <Pill
              label={bhkLabel}
              active={Boolean(filters.bhk.length)}
              count={filters.bhk.length > 1 ? filters.bhk.length : undefined}
              onClick={() => openPopup("bhk")}
              onClear={
                filters.bhk.length
                  ? () => clearAndFetch({ ...filters, bhk: [] })
                  : undefined
              }
            />
            <Pill
              label="More Filters"
              active={hasAnyMoreFilters}
              count={
                (filters.furnishings.length ? 1 : 0) +
                  (filters.amenities.length ? 1 : 0) +
                  (typeof filters.sizeMin === "number" ||
                  typeof filters.sizeMax === "number"
                    ? 1
                    : 0) +
                  (typeof filters.privateGarden === "boolean" ? 1 : 0) +
                  (typeof filters.terrace === "boolean" ? 1 : 0) +
                  (typeof filters.hasNaturalLight === "boolean" ? 1 : 0) +
                  (typeof filters.hasCrossVentilation === "boolean" ? 1 : 0) +
                  (filters.postedSince ? 1 : 0) || undefined
              }
              onClick={() => openPopup("more")}
              onClear={
                hasAnyFilters ? () => clearAndFetch(defaultFilters) : undefined
              }
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Properties
          </h1>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link to="/properties/new">Add Property</Link>
            </Button>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-full space-y-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <PropertyListItemSkeleton key={idx} />
              ))}
            </div>
          </div>
        )}

        {!!error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
            <p className="text-red-500">Failed to load the properties</p>
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="text-center py-20">
            <p className="text-pearl-subtle text-lg mb-4">
              No properties found.
            </p>
          </div>
        )}

        <div className="space-y-5">
          {items.map((property) => {
            const price =
              property.listingType === "rent"
                ? property.rentPricePerMonth
                : property.salePrice;

            const likesBy = property.likesBy || [];
            const isLiked = Boolean(
              currentUser?._id &&
              likesBy.some(
                (userId) => String(userId) === String(currentUser?._id),
              ),
            );
            const likesCount = likesBy.length;

            const handleToggleLike = async () => {
              if (!currentUser) {
                navigate("/signin");
                return;
              }
              try {
                if (isLiked) {
                  const updated = await unlikeProperty(property._id).unwrap();
                  setItems((prev) =>
                    prev.map((p) =>
                      p._id === property._id ? (updated as Property) : p,
                    ),
                  );
                } else {
                  const updated = await likeProperty(property._id).unwrap();
                  setItems((prev) =>
                    prev.map((p) =>
                      p._id === property._id ? (updated as Property) : p,
                    ),
                  );
                }
              } catch {
                // ignore
              }
            };
            const formattedPrice = price
              ? `₹${price.toLocaleString()}`
              : "Price not set";

            const fullAddress = property.address
              ? `${property.address}, ${property.city}`
              : `${property.location}, ${property.city}`;

            return (
              <PropertyListItem
                key={property._id}
                property={property}
                formattedPrice={formattedPrice}
                fullAddress={fullAddress}
                isLiked={isLiked}
                likesCount={likesCount}
                likeBusy={likeBusy}
                onToggleLike={handleToggleLike}
              />
            );
          })}
        </div>
      </div>

      {toast ? (
        <div className="fixed top-4 left-0 right-0 z-[60] flex justify-center px-4">
          <div className="bg-black/80 text-white text-sm px-4 py-2 rounded-lg">
            {toast}
          </div>
        </div>
      ) : null}

      {activePopup === "listingType" ? (
        <PopupShell title="Rent" onClose={closePopup}>
          <div className="bg-pearl-card border border-pearl-border rounded-b-2xl p-4">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-pearl-text mb-3">
                  Residential
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(["rent", "sale"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setDraft({ ...draft, listingTypes: [v] })}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        draft.listingTypes[0] === v
                          ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                          : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                      }`}
                    >
                      {v === "rent" ? "Rent" : "Buy"}
                    </button>
                  ))}
                  {/* <button
                    type="button"
                    onClick={() => setDraft({ ...draft, listingTypes: [] })}
                    className="rounded-full border border-pearl-border bg-pearl-card px-4 py-2 text-sm text-pearl-subtle hover:bg-pearl-surface"
                  >
                    PG
                  </button> */}
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-pearl-text mb-3">
                  Commercial
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, listingTypes: ["sale"] })
                    }
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      draft.listingTypes[0] === "sale"
                        ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                        : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, listingTypes: ["rent"] })
                    }
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      draft.listingTypes[0] === "rent"
                        ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                        : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                    }`}
                  >
                    Lease
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={applyDraft}
                loading={isLoading || isFetching}
                loadingText="Loading..."
              >
                Done
              </Button>
            </div>
          </div>
        </PopupShell>
      ) : null}

      {activePopup === "localities" ? (
        <PopupShell title="Top Localities" onClose={closePopup}>
          <div className="bg-pearl-card border border-pearl-border rounded-b-2xl p-4">
            <div className="flex flex-wrap gap-2">
              {[
                "Shela",
                "South Bopal",
                "Vaishnodevi Circle",
                "Shilaj",
                "Gota",
                "Thaltej",
                "Satellite",
                "Chandkheda",
                "Bodakdev",
                "Bopal",
              ].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      cities: toggleInArray(draft.cities, c),
                    })
                  }
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    draft.cities.includes(c)
                      ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                      : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                  }`}
                >
                  <span
                    className={
                      draft.cities.includes(c)
                        ? "text-pearl-primary"
                        : "text-pearl-subtle"
                    }
                  >
                    {draft.cities.includes(c) ? "✓" : "+"}
                  </span>{" "}
                  {c}
                </button>
              ))}
            </div>

            <label className="mt-6 flex items-center gap-2 text-sm text-pearl-text">
              <input
                type="checkbox"
                checked={draft.cities.length >= 10}
                onChange={(e) => {
                  if (e.target.checked) {
                    setDraft({
                      ...draft,
                      cities: [
                        "Shela",
                        "South Bopal",
                        "Vaishnodevi Circle",
                        "Shilaj",
                        "Gota",
                        "Thaltej",
                        "Satellite",
                        "Chandkheda",
                        "Bodakdev",
                        "Bopal",
                      ],
                    });
                  } else {
                    setDraft({ ...draft, cities: [] });
                  }
                }}
                className="accent-pearl-primary"
              />
              <span>Select All</span>
            </label>

            <div className="mt-6 flex justify-end">
              <Button
                onClick={applyDraft}
                loading={isLoading}
                loadingText="Loading..."
              >
                Done
              </Button>
            </div>
          </div>
        </PopupShell>
      ) : null}

      {activePopup === "budget" ? (
        <PopupShell title="Budget" onClose={closePopup}>
          <div className="bg-pearl-card border border-pearl-border rounded-b-2xl p-4">
            <div className="grid grid-cols-2 gap-3">
              <input
                inputMode="numeric"
                value={draft.priceMin ?? ""}
                placeholder="Min"
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    priceMin: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                className="w-full rounded-lg border border-pearl-border bg-pearl-card px-3 py-2 text-sm text-pearl-text placeholder:text-pearl-subtle focus:outline-none focus:ring-2 focus:ring-pearl-primary"
              />
              <input
                inputMode="numeric"
                value={draft.priceMax ?? ""}
                placeholder="Max"
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    priceMax: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                className="w-full rounded-lg border border-pearl-border bg-pearl-card px-3 py-2 text-sm text-pearl-text placeholder:text-pearl-subtle focus:outline-none focus:ring-2 focus:ring-pearl-primary"
              />
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                onClick={applyDraft}
                loading={isLoading}
                loadingText="Loading..."
              >
                Done
              </Button>
            </div>
          </div>
        </PopupShell>
      ) : null}

      {activePopup === "propertyType" ? (
        <PopupShell title="Property Type" onClose={closePopup}>
          <div className="bg-pearl-card border border-pearl-border rounded-b-2xl p-4">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-pearl-text mb-3">
                  Residential
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Flat", value: "flat" },
                    { label: "House/Villa", value: "villa" },
                    { label: "Bungalow", value: "bungalow" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          types: toggleInArray(prev.types, opt.value),
                        }))
                      }
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        draft.types.includes(opt.value)
                          ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                          : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                      }`}
                    >
                      <span
                        className={
                          draft.types.includes(opt.value)
                            ? "text-pearl-primary"
                            : "text-pearl-subtle"
                        }
                      >
                        {draft.types.includes(opt.value) ? "✓" : "+"}
                      </span>{" "}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-pearl-text mb-3">
                  Commercial
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Commercial", value: "commercial" },
                    { label: "Shop", value: "shop" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          types: toggleInArray(prev.types, opt.value),
                        }))
                      }
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        draft.types.includes(opt.value)
                          ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                          : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                      }`}
                    >
                      <span
                        className={
                          draft.types.includes(opt.value)
                            ? "text-pearl-primary"
                            : "text-pearl-subtle"
                        }
                      >
                        {draft.types.includes(opt.value) ? "✓" : "+"}
                      </span>{" "}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-pearl-text mb-3">
                  Others
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        types: toggleInArray(prev.types, "plot"),
                      }))
                    }
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      draft.types.includes("plot")
                        ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                        : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                    }`}
                  >
                    <span
                      className={
                        draft.types.includes("plot")
                          ? "text-pearl-primary"
                          : "text-pearl-subtle"
                      }
                    >
                      {draft.types.includes("plot") ? "✓" : "+"}
                    </span>{" "}
                    Plot
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                onClick={applyDraft}
                loading={isLoading}
                loadingText="Loading..."
              >
                Done
              </Button>
            </div>
          </div>
        </PopupShell>
      ) : null}

      {activePopup === "bhk" ? (
        <PopupShell title="BHK" onClose={closePopup}>
          <div className="bg-pearl-card border border-pearl-border rounded-b-2xl p-4">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() =>
                    setDraft({ ...draft, bhk: toggleInArray(draft.bhk, n) })
                  }
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    draft.bhk.includes(n)
                      ? "border-pearl-primary bg-pearl-primary/15 text-pearl-text"
                      : "border-pearl-border bg-pearl-card text-pearl-subtle hover:bg-pearl-surface"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={applyDraft}
                loading={isLoading}
                loadingText="Loading..."
              >
                Done
              </Button>
            </div>
          </div>
        </PopupShell>
      ) : null}

      {activePopup === "more" ? (
        <PopupShell title="More Filters" onClose={closePopup}>
          <PropertyFilters
            value={draft}
            onChange={setDraft}
            onApply={applyDraft}
            onClear={async () => {
              setDraft(defaultFilters);
            }}
            totalCount={
              typeof draftPreviewData?.meta?.total === "number"
                ? draftPreviewData.meta.total
                : draftPreviewData?.items
                  ? draftPreviewData.items.length
                  : 0
            }
            busy={isDraftPreviewLoading || isDraftPreviewFetching}
          />
        </PopupShell>
      ) : null}
    </main>
  );
};

export default PropertiesList;
