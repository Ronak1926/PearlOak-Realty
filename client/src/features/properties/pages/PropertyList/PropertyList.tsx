import { Link, useNavigate } from "react-router-dom";
import {
  useGetPropertiesQuery,
  useLikePropertyMutation,
  useUnlikePropertyMutation,
} from "@/redux/property/propertyApi";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

import PropertyListItem from "./components/PropertyListItem";
import PropertyListItemSkeleton from "./components/PropertyListItemSkeleton";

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

            return (
              <PropertyListItem
                key={property._id}
                property={property}
                formattedPrice={formattedPrice}
                fullAddress={fullAddress}
                isLiked={isLiked}
                likesCount={likesCount}
                likeBusy={likeLoading || unlikeLoading}
                onToggleLike={handleToggleLike}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default PropertiesList;
