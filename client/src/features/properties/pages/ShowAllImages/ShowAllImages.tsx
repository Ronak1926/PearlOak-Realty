import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { http } from "@/lib/http";
import { BackArrowIcon } from "@/components/icons";

type Property = {
  _id: string;
  name?: string;
  type: string;
  images: { url: string }[];
};

type PropertyResponse = {
  data?: {
    data?: Property;
  };
};

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (!err || typeof err !== "object") return fallback;

  const response = (err as { response?: { data?: unknown } }).response;
  const data = response?.data;

  if (data && typeof data === "object" && "message" in data) {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }

  return fallback;
};

const ShowAllImages: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await http.get(`/properties/${id}`);
        const payload = (res as PropertyResponse).data?.data ?? null;
        setData(payload);
      } catch (e: unknown) {
        setError(getErrorMessage(e, "Failed to load property"));
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 text-pearl-text">
        Loading...
      </main>
    );

  if (error || !data)
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 text-pearl-text">
        {error || "Not found"}
      </main>
    );

  const images = data.images || [];
  const initialIndex = Number(searchParams.get("start") || 0);

  const [heroImage, ...otherImages] = images;

  return (
    <main className="min-h-screen bg-pearl-bg">
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-pearl-subtle hover:text-pearl-text transition-colors"
          >
            <BackArrowIcon />
            Back to property
          </button>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wide text-pearl-subtle">
              Photo gallery
            </p>
            <h1 className="text-lg md:text-2xl font-semibold text-pearl-text">
              {data.name || data.type}
            </h1>
            <p className="text-xs md:text-sm text-pearl-subtle">
              {images.length} photos
            </p>
          </div>
        </div>

        {heroImage && (
          <div className="mb-8 overflow-hidden rounded-3xl bg-pearl-surface border border-pearl-border shadow-sm">
            <img
              src={heroImage.url}
              alt={data.name || data.type}
              className="w-full h-[280px] md:h-[420px] lg:h-[520px] object-cover"
              loading={initialIndex === 0 ? "eager" : "lazy"}
            />
          </div>
        )}

        {otherImages.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-pearl-subtle">More photos</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherImages.map((img, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-2xl bg-pearl-surface border border-pearl-border group"
                >
                  <img
                    src={img.url}
                    alt={data.name || data.type}
                    className="w-full h-full max-h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading={index + 1 > 4 ? "lazy" : "eager"}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default ShowAllImages;
