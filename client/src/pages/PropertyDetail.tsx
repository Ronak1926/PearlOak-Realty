import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { http } from '@/lib/http'

type Property = {
  _id: string
  name?: string
  type: string
  description?: string
  location: string
  city: string
  pincode: string
  address?: string
  listingType: 'rent' | 'sale'
  rentPricePerMonth?: number
  salePrice?: number
  sizeSqFt: number
  bhk?: number
  bathrooms?: number
  balconies?: number
  parkingSpots?: number
  availabilityStatus?: 'available' | 'sold' | 'occupied'
  amenities?: string[]
  builtYear?: number
  lotSizeSqFt?: number
  images: { url: string }[]
  createdAt?: string
}

const PropertyDetail: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const res = await http.get(`/properties/${id}`)
        setData(res.data?.data || null)
      } catch (e: any) {
        setError(e?.response?.data?.message || 'Failed to load property')
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  if (loading)
    return (
      <main className="max-w-6xl mx-auto px-4 py-12 text-pearl-text">Loading...</main>
    )
  if (error || !data)
    return (
      <main className="max-w-6xl mx-auto px-4 py-12 text-pearl-text">{error || 'Not found'}</main>
    )

  const images = data.images || []
  const primaryImage = images[0]
  const secondaryImages = images.slice(1, 3)

  const listedDate = data.createdAt ? new Date(data.createdAt) : null

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-8 bg-pearl-bg text-pearl-text">
      {/* Hero header */}
      <header className="space-y-4">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-pearl-subtle hover:text-pearl-text flex items-center gap-1"
        >
          <span>&larr;</span>
          <span>Back to home</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl">{data.name || data.type}</h1>
            <p className="text-pearl-subtle mt-1">
              {data.address || data.location}, {data.city} - {data.pincode}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="px-3 py-1.5 text-sm rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text">
              Share
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text">
              Favorite
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text">
              Browse nearby listings
            </button>
          </div>
        </div>
      </header>

      {/* Image gallery full width */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 aspect-[16/9] rounded-xl overflow-hidden bg-pearl-surface border border-pearl-border">
          {primaryImage && (
            <img
              src={primaryImage.url}
              alt={data.name || data.type}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="flex flex-col gap-3">
          {secondaryImages.map((img, i) => (
            <div
              key={i}
              className="aspect-[16/9] rounded-xl overflow-hidden bg-pearl-surface border border-pearl-border"
            >
              <img src={img.url} alt={data.name || data.type} className="w-full h-full object-cover" />
            </div>
          ))}
          <button className="mt-auto w-full py-2.5 text-sm rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text">
            View all photos ({images.length})
          </button>
        </div>
      </section>

      {/* Stats + description/owner + price/tour */}
      <section className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-6">
          <div className="bg-pearl-card border border-pearl-border rounded-xl px-6 py-4 grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm">
            {data.bhk !== undefined && (
              <div>
                <p className="text-pearl-subtle text-xs">Bedrooms</p>
                <p className="mt-1 font-medium">{data.bhk}</p>
              </div>
            )}
            {data.bathrooms !== undefined && (
              <div>
                <p className="text-pearl-subtle text-xs">Bathrooms</p>
                <p className="mt-1 font-medium">{data.bathrooms}</p>
              </div>
            )}
            {data.balconies !== undefined && (
              <div>
                <p className="text-pearl-subtle text-xs">Balcony</p>
                <p className="mt-1 font-medium">{data.balconies}</p>
              </div>
            )}
            <div>
              <p className="text-pearl-subtle text-xs">Square Area</p>
              <p className="mt-1 font-medium">{data.sizeSqFt} sqft</p>
            </div>
            <div>
              <p className="text-pearl-subtle text-xs">Status</p>
              <p className="mt-1 font-medium capitalize">{data.availabilityStatus || 'active'}</p>
            </div>
          </div>

          {/* Description and owner */}
          <section className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-medium text-lg">Description</h2>
              <p className="text-sm text-pearl-subtle whitespace-pre-line">
                {data.description ||
                  'This is a well-maintained property with great natural light and convenient access to nearby amenities.'}
              </p>
            </div>

            <div className="bg-pearl-card border border-pearl-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-pearl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pearl-surface" />
                <div>
                  <p className="text-sm font-medium">Listed by property owner</p>
                  <p className="text-xs text-pearl-subtle">Owner name</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg text-sm font-medium">
                  Ask a question
                </button>
                <button className="px-4 py-2 rounded-full border border-pearl-border bg-pearl-mutedBtn text-sm">
                  Get more info
                </button>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="bg-pearl-card border border-pearl-border rounded-xl p-4 space-y-4 shadow-pearl">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase text-pearl-subtle">
                {data.listingType === 'rent' ? 'Rent price' : 'Sale price'}
              </span>
              <span className="text-2xl font-semibold text-pearl-text">
                {data.listingType === 'rent'
                  ? `₹${data.rentPricePerMonth?.toLocaleString()}/month`
                  : `₹${data.salePrice?.toLocaleString()}`}
              </span>
              <p className="text-xs text-pearl-subtle">Status: {data.availabilityStatus || 'available'}</p>
            </div>

            <div className="space-y-3">
              <h2 className="font-medium text-sm">Request a home tour</h2>
              <div className="flex gap-2 text-xs">
                <button className="flex-1 px-3 py-2 rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text">
                  In person
                </button>
                <button className="flex-1 px-3 py-2 rounded-full bg-pearl-primary text-pearl-bg">
                  Virtual
                </button>
              </div>
              <div className="space-y-1 text-xs">
                <label className="block">Select tour date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary text-sm"
                />
              </div>
              <button className="w-full py-2.5 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg text-sm font-medium">
                Request a tour
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* Rental features */}
      <section className="space-y-4">
        <h2 className="font-medium text-lg">Rental features</h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
          <div>
            <dt className="text-pearl-subtle">Listed on</dt>
            <dd>{listedDate ? listedDate.toLocaleDateString() : '—'}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">City</dt>
            <dd>{data.city}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Status</dt>
            <dd>{data.availabilityStatus ? 'Available now' : '—'}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Year built</dt>
            <dd>{data.builtYear || '—'}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Type</dt>
            <dd className="capitalize">{data.type}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Size</dt>
            <dd>{data.sizeSqFt} sqft</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Lot size</dt>
            <dd>{data.lotSizeSqFt ? `${data.lotSizeSqFt} sqft` : '—'}</dd>
          </div>
          <div>
            <dt className="text-pearl-subtle">Parking area</dt>
            <dd>{data.parkingSpots ? `${data.parkingSpots} spots` : '—'}</dd>
          </div>
        </dl>

        {data.amenities && data.amenities.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium text-sm">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {data.amenities.map((a) => (
                <span
                  key={a}
                  className="px-2 py-1 rounded-full border border-pearl-border text-xs text-pearl-subtle"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default PropertyDetail
