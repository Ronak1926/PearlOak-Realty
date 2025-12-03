import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { http } from '@/lib/http'

type Property = {
  _id: string
  name?: string
  type: string
  city: string
  location: string
  sizeSqFt: number
  listingType: 'rent' | 'sale'
  rentPricePerMonth?: number
  salePrice?: number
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
    <main className="max-w-6xl mx-auto px-4 py-12 bg-pearl-bg text-pearl-text">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl sm:text-3xl">Properties</h1>
        <Link
          to="/properties/new"
          className="px-4 py-2 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium"
        >
          Add Property
        </Link>
      </div>
      {loading && <p>Loading...</p>}

      {error && (
        <p className="text-red-400 mb-4">
          {error}
        </p>
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-pearl-subtle mt-6">
          No properties found. Add your first property!
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <Link
            key={p._id}
            to={`/properties/${p._id}`}
            className="bg-pearl-card border border-pearl-border rounded-xl overflow-hidden hover:shadow-pearl transition-shadow"
          >
            <div className="aspect-[4/3] bg-pearl-surface">
              {p.images?.[0]?.url && (
                <img
                  src={p.images[0].url}
                  alt={p.name || p.type}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{p.name || p.type}</h3>
                <span className="text-pearl-primary">
                  {p.listingType === 'rent'
                    ? `₹${p.rentPricePerMonth}/mo`
                    : `₹${p.salePrice}`}
                </span>
              </div>
              <p className="text-sm text-pearl-subtle mt-1">
                {p.city} • {p.sizeSqFt} sqft
              </p>
            </div>
          </Link>
        ))}
      </div>

    </main>
  )
}

export default PropertiesList
