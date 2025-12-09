import { Link, useNavigate } from 'react-router-dom'
import { AreaIcon, BathroomIcon, BedroomIcon, HeartIcon, ImagePlaceholderIcon } from '@/components/icons'
import { useGetPropertiesQuery, useLikePropertyMutation, useUnlikePropertyMutation } from '@/redux/property/propertyApi'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'


const PropertiesList: React.FC = () => {
  const {data, isLoading, error} = useGetPropertiesQuery()
  const items = data || []
  const {currentUser} = useSelector((state: RootState) => state.user)
  const navigate = useNavigate()

  const [likeProperty, {isLoading: likeLoading}] = useLikePropertyMutation()
  const [unlikeProperty, {isLoading: unlikeLoading}] = useUnlikePropertyMutation()
  const formatNumber = (num: number): string => {
  if (num < 10000) {
    return num.toLocaleString(); 
  }
    const units = ["", "K", "M", "B", "T"];
    let unitIndex = 0;
    let scaled = num;

    while (scaled >= 1000 && unitIndex < units.length - 1) {
      scaled /= 1000;
      unitIndex++;
    }
    const formatted =scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1);

    return `${formatted}${units[unitIndex]}`;
  
  }

  return (
    <main className="min-h-screen bg-pearl-bg text-pearl-text">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Properties</h1>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((property) => {
            const price = property.listingType === 'rent'
              ? property.rentPricePerMonth
              : property.salePrice
            
            const likesBy = property.likesBy || [];
            const isLiked = Boolean(
              currentUser?._id  &&
              likesBy.some((userId) => String(userId) === String(currentUser?._id))
            )
            const likesCount = likesBy.length;

            const handleToggleLike = () => {
            if (!currentUser) {
              navigate('/singin')
            }; 
            if (isLiked) {
              unlikeProperty(property._id);
            } else {
              likeProperty(property._id);
            }
          };
            const formattedPrice = price
              ? `₹${price.toLocaleString()}`
              : 'Price not set'
            

            const fullAddress = property.address
              ? `${property.address}, ${property.city}`
              : `${property.location}, ${property.city}`

            return (
              <div
                key={property._id}
                className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border transition-all duration-300 group"
              >
                {/* Property Image with Price Overlay */}
                <div className="relative aspect-[16/10] bg-pearl-surface overflow-hidden">
                 <Link to={`/properties/${property._id}`}> 
                  {property.images?.[0]?.url ? (
                    <>
                    <img
                      src={property.images[0].url}
                      alt={property.name || property.type}
                      className="w-full h-full object-cover transition-transform duration-300"
                    />
                    <div className="absolute inset-0 group-hover:bg-black/20 transition-all duration-300"></div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-pearl-surface">
                      <ImagePlaceholderIcon className="w-16 h-16 text-pearl-border" />
                    </div>
                  )}
                   </Link>

                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full font-semibold text-lg">
                    {formattedPrice}
                  </div>
                </div>

                {/* Property Details */}
                <div className="p-5">
                  {/* Property Type Badge */}
                  <p className="text-sm text-pearl-subtle mb-2 capitalize">
                    {property.type} for {property.listingType}
                  </p>

                  {/* Property Address */}
                  <h3 className="text-lg font-semibold text-pearl-text mb-1 line-clamp-1">
                    {property.name || `${property.type.charAt(0).toUpperCase() + property.type.slice(1)} Property`}
                  </h3>
                  <p className="text-sm text-pearl-subtle mb-4 line-clamp-1">
                    {fullAddress}
                  </p>

                  {/* Property Stats */}
                  <div className="flex items-center gap-4 mb-5 text-pearl-text">
                    {property.bhk !== undefined && (
                      <div className="flex items-center gap-1.5">
                        <BedroomIcon className="w-5 h-5 text-pearl-subtle" />
                        <span className="text-sm">{property.bhk} Bed</span>
                      </div>
                    )}

                    {property.bathrooms !== undefined && (
                      <div className="flex items-center gap-1.5">
                        <BathroomIcon className="w-5 h-5 text-pearl-subtle" />
                        <span className="text-sm">{property.bathrooms} Bath</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <AreaIcon className="w-5 h-5 text-pearl-subtle" />
                      <span className="text-sm">{property.sizeSqFt} Sqft</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/properties/${property._id}`}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-pearl-surface hover:bg-pearl-mutedBtn border border-pearl-border text-pearl-text font-medium text-center transition-colors"
                    >
                      More Details
                    </Link>
                    <button
                      onClick={handleToggleLike}
                      disabled={likeLoading || unlikeLoading}
                      className="w-11 h-11 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn flex items-center justify-center transition-colors"
                    >
                      <HeartIcon
                        filled={isLiked}
                        className={isLiked ? "text-red-500 w-5 h-5" : "text-pearl-text w-5 h-5"}
                      />
                      {/* optional count */}
                      <span className="text-xs ml-1">{formatNumber(likesCount)}</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
      </div>
    </main>
  )
}

export default PropertiesList
