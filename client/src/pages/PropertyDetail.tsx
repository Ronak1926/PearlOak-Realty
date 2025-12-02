import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { http } from '@/lib/http'

type Property = {
  _id: string
  name?: string
  type: string
  location: string
  city: string
  pincode: string
  sizeSqFt: number
  listingType: 'rent' | 'sale'
  rentPricePerMonth?: number
  salePrice?: number
  bhk?: number
  parkingSpots?: number
  floors?: number
  privateGarden?: boolean
  images: { url: string }[]
}

const PropertyDetail: React.FC = () => {
  const { id } = useParams()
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

  if (loading) return <main className="max-w-6xl mx-auto px-4 py-12">Loading...</main>
  if (error || !data) return <main className="max-w-6xl mx-auto px-4 py-12">{error || 'Not found'}</main>

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-3">
          {(data.images || []).map((img, i) => (
            <div key={i} className="aspect-[4/3] bg-lux-surface rounded-md overflow-hidden border border-lux-border">
              <img src={img.url} alt={data.name || data.type} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div>
          <h1 className="font-display text-3xl">{data.name || data.type}</h1>
          <p className="text-lux-subtle mt-1">{data.location}, {data.city} - {data.pincode}</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-lux-gold text-xl">
              {data.listingType === 'rent' ? `₹${data.rentPricePerMonth}/mo` : `₹${data.salePrice}`}
            </span>
            <span className="text-sm text-lux-subtle">{data.sizeSqFt} sqft</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {data.bhk !== undefined && <div className="bg-lux-card border border-lux-border rounded-md p-3">BHK: {data.bhk}</div>}
            {data.parkingSpots !== undefined && <div className="bg-lux-card border border-lux-border rounded-md p-3">Parking: {data.parkingSpots}</div>}
            {data.floors !== undefined && <div className="bg-lux-card border border-lux-border rounded-md p-3">Floors: {data.floors}</div>}
            {data.privateGarden !== undefined && <div className="bg-lux-card border border-lux-border rounded-md p-3">Private Garden: {data.privateGarden ? 'Yes' : 'No'}</div>}
          </div>
        </div>
      </div>
    </main>
  )
}

export default PropertyDetail
