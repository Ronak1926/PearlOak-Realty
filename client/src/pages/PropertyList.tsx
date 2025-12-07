import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { http } from '@/lib/http'

type Property = {
  _id: string
  name?: string
  type: string
  city: string
  location: string
  address?: string
  sizeSqFt: number
  bhk?: number
  bathrooms?: number
  listingType: 'rent' | 'sale'
  rentPricePerMonth?: number
  salePrice?: number
  availabilityStatus?: 'available' | 'sold' | 'occupied'
  images: { url: string }[]
}

const PropertiesList: React.FC = () => {
  const [items, setItems] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const res = await http.get('/properties')
        setItems(res.data?.data || [])
      } catch (e: any) {
        setError(e?.response?.data?.message || 'Failed to load properties')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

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

        {loading && (
          <div className="flex items-center justify-center py-20">
            <p className="text-pearl-subtle text-lg">Loading properties...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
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

            const formattedPrice = price
              ? `₹${price.toLocaleString()}`
              : 'Price not set'

            const fullAddress = property.address
              ? `${property.address}, ${property.city}`
              : `${property.location}, ${property.city}`

            return (
              <div
                key={property._id}
                className="bg-pearl-card rounded-2xl overflow-hidden border border-pearl-border hover:shadow-md transition-all duration-300 group"
              >
                {/* Property Image with Price Overlay */}
                <div className="relative aspect-[16/10] bg-pearl-surface overflow-hidden">
                 <Link to={`/properties/${property._id}`}> 
                  {property.images?.[0]?.url ? (
                    <img
                      src={property.images[0].url}
                      alt={property.name || property.type}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-pearl-surface">
                      <svg className="w-16 h-16 text-pearl-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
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
                        <svg className="w-5 h-5 text-pearl-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span className="text-sm">{property.bhk} Bed</span>
                      </div>
                    )}

                    {property.bathrooms !== undefined && (
                      <div className="flex items-center gap-1.5">
                        <svg className="w-5 h-5 text-pearl-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="text-sm">{property.bathrooms} Bath</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <svg className="w-5 h-5 text-pearl-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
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
                    <button className="w-11 h-11 rounded-xl border border-pearl-border bg-pearl-surface hover:bg-pearl-mutedBtn flex items-center justify-center transition-colors group/heart">
                      <svg className="w-5 h-5 text-pearl-text group-hover/heart:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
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
