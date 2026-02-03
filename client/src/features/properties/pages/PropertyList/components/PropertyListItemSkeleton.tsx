import React from "react";

const PropertyListItemSkeleton: React.FC = () => {
  const shimmer =
    "bg-[linear-gradient(90deg,rgba(148,163,184,0.18)_25%,rgba(148,163,184,0.35)_37%,rgba(148,163,184,0.18)_63%)] bg-[length:400%_100%] animate-shimmer";

  return (
    <div className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-80 w-full p-4">
          <div
            className={`relative w-full h-48 md:h-40 rounded-xl overflow-hidden border border-pearl-border ${shimmer}`}
          />
        </div>

        <div className="flex-1 px-4 pb-4 md:py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className={`h-5 w-2/3 rounded border border-pearl-border ${shimmer}`} />
              <div className={`mt-2 h-4 w-3/4 rounded border border-pearl-border ${shimmer}`} />
              <div className={`mt-3 h-3 w-1/3 rounded border border-pearl-border ${shimmer}`} />
            </div>

            <div className={`shrink-0 h-9 w-20 rounded-lg border border-pearl-border ${shimmer}`} />
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className={`h-14 rounded-lg border border-pearl-border ${shimmer}`} />
            <div className={`h-14 rounded-lg border border-pearl-border ${shimmer}`} />
            <div className={`h-14 rounded-lg border border-pearl-border ${shimmer}`} />
          </div>

          <div className="mt-4 space-y-2">
            <div className={`h-4 w-full rounded border border-pearl-border ${shimmer}`} />
            <div className={`h-4 w-4/5 rounded border border-pearl-border ${shimmer}`} />
          </div>
        </div>

        <div className="md:w-64 w-full px-4 pb-4 md:p-4 md:border-l border-pearl-border">
          <div className="flex md:flex-col items-start md:items-stretch justify-between md:justify-start gap-4">
            <div className={`h-6 w-28 rounded border border-pearl-border ${shimmer}`} />

            <div className="flex md:flex-col gap-2 w-full md:w-auto">
              <div className={`h-10 flex-1 md:flex-none rounded-xl border border-pearl-border ${shimmer}`} />
              <div className={`h-10 flex-1 md:flex-none rounded-xl border border-pearl-border ${shimmer}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListItemSkeleton;
