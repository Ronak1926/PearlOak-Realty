import { Link, useNavigate } from "react-router-dom";
import {
  AreaIcon,
  BathroomIcon,
  BedroomIcon,
  HeartIcon,
  ImagePlaceholderIcon,
} from "@/components/icons";
import {
  useGetPropertiesQuery,
  useLikePropertyMutation,
  useUnlikePropertyMutation,
} from "@/redux/property/propertyApi";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { formatNumber } from "@/shared/utils";

const PropertiesList: React.FC = () => {
  const { data, isLoading, error } = useGetPropertiesQuery();
  const items = data || [];
  const { currentUser } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();

  const [likeProperty, { isLoading: likeLoading }] = useLikePropertyMutation();
  const [unlikeProperty, { isLoading: unlikeLoading }] =
    useUnlikePropertyMutation();

  return (
    <main className="min-h-screen bg-pearl-bg text-pearl-text">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Properties
          </h1>
          <Link
            to="/properties/new"
            className="px-6 py-2.5 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors"
          >
            Add Property
          </Link>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <p className="text-pearl-subtle text-lg">Loading properties...</p>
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
              No properties found. Add your first property!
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
                  (userId) => String(userId) === String(currentUser?._id)
                )
            );
            const likesCount = likesBy.length;

            const handleToggleLike = () => {
              if (!currentUser) {
                navigate("/signin");
              }
              if (isLiked) {
                unlikeProperty(property._id);
              } else {
                likeProperty(property._id);
              }
            };
            const formattedPrice = price ? `₹${price.toLocaleString()}` : "Price not set";

            const fullAddress = property.address
              ? `${property.address}, ${property.city}`
              : `${property.location}, ${property.city}`;

            const mainImage = property.images?.[0]?.url;
            const photosCount = property.images?.length || 0;

            return (
              <div
                key={property._id}
                className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-80 w-full p-4">
                    <div className="relative w-full h-48 md:h-40 rounded-xl overflow-hidden bg-pearl-surface border border-pearl-border">
                      <Link to={`/properties/${property._id}`} className="block w-full h-full">
                        {mainImage ? (
                          <img
                            src={mainImage}
                            alt={property.name || property.type}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-pearl-surface">
                            <ImagePlaceholderIcon className="w-16 h-16 text-pearl-border" />
                          </div>
                        )}
                      </Link>

                      {photosCount > 0 && (
                        <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-md">
                          {photosCount}+ Photos
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 px-4 pb-4 md:py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold text-pearl-text line-clamp-1">
                          {property.name ||
                            `${property.type.charAt(0).toUpperCase() + property.type.slice(1)} Property`}
                        </h3>
                        <p className="text-sm text-pearl-subtle line-clamp-1 mt-1">
                          {fullAddress}
                        </p>
                        <p className="text-xs text-pearl-subtle mt-2 capitalize">
                          {property.type} for {property.listingType}
                        </p>
                      </div>

                      <button
                        onClick={handleToggleLike}
                        disabled={likeLoading || unlikeLoading}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn transition-colors"
                        aria-label={isLiked ? "Unlike" : "Like"}
                      >
                        <HeartIcon
                          filled={isLiked}
                          className={
                            isLiked
                              ? "text-red-500 w-5 h-5"
                              : "text-pearl-text w-5 h-5"
                          }
                        />
                        <span className="text-xs text-pearl-subtle">
                          {formatNumber(likesCount)}
                        </span>
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {property.furnishing && (
                        <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
                          <p className="text-[11px] text-pearl-subtle">FURNISHING</p>
                          <p className="text-sm font-medium text-pearl-text capitalize">
                            {String(property.furnishing).replace("-", " ")}
                          </p>
                        </div>
                      )}
                      {property.bathrooms !== undefined && (
                        <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
                          <p className="text-[11px] text-pearl-subtle">BATHROOM</p>
                          <p className="text-sm font-medium text-pearl-text inline-flex items-center gap-2">
                            <BathroomIcon className="w-4 h-4 text-pearl-subtle" />
                            {property.bathrooms}
                          </p>
                        </div>
                      )}
                      <div className="px-3 py-2 rounded-lg bg-pearl-surface border border-pearl-border">
                        <p className="text-[11px] text-pearl-subtle">AREA</p>
                        <p className="text-sm font-medium text-pearl-text inline-flex items-center gap-2">
                          <AreaIcon className="w-4 h-4 text-pearl-subtle" />
                          {property.sizeSqFt} Sqft
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-pearl-subtle line-clamp-2">
                      {property.description || ""}
                    </p>
                  </div>

                  <div className="md:w-64 w-full px-4 pb-4 md:p-4 md:border-l border-pearl-border">
                    <div className="flex md:flex-col items-start md:items-stretch justify-between md:justify-start gap-4">
                      <div className="text-pearl-text">
                        <p className="text-xl font-bold">{formattedPrice}</p>
                      </div>

                      <div className="flex md:flex-col gap-2 w-full md:w-auto">
                        <Link
                          to={`/properties/${property._id}`}
                          className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium transition-colors"
                        >
                          Contact Owner
                        </Link>
                        <Link
                          to={`/properties/${property._id}`}
                          className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl border border-pearl-primary text-pearl-primary hover:bg-pearl-primary/10 font-medium transition-colors"
                        >
                          Ask Society Name
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default PropertiesList;
