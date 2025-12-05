import { ChangeEvent, FormEvent, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { CustomSelect } from "@/components/CustomSelect"
import {http} from "@/lib/http"

const propertyTypes = ['bungalow','flat','villa','commercial','shop','plot'] as const
const listingTypes = ['rent', 'sale'] as const
const furnishingTypes = ['unfurnished', 'semi-furnished', 'fully-furnished'] as const
const ventilationType = ['natural', 'mechanical', 'both']
const availabilityStatus = ["available","sold","occupied"]

type PropertyType = typeof propertyTypes[number]
type ListingType = typeof listingTypes[number]
type FurnishingType = typeof furnishingTypes[number]
type VentilationType = typeof ventilationType[number]
type AvailabilityStatus = typeof availabilityStatus[number]


interface FormState {
  name: string
  type: PropertyType | ''
  description: string

  location: string
  city: string
  pincode: string
  address: string
  landmark: string

  builtYear: number | ''
  sizeSqFt: number | ''
  lotSizeSqFt: number | ''     
  bhk: number | ''                
  bathrooms: number | ''
  balconies: number | ''
  floors: number | ''
  furnishing: FurnishingType | ''
  parkingSpots: number | ''       


  hasNaturalLight: boolean
  hasCrossVentilation: boolean
  windowCount: number| ''
  ventilationType: VentilationType | ''
  ventilationFeatures: string

  listingType: ListingType | ''
  rentPricePerMonth: number | ''  
  salePrice: number | ''          
  securityDeposit: number | ''
  maintenanceFee: number | ''
  availabilityStatus: AvailabilityStatus | ''

  amenities: string

  privateGarden:boolean
  terrace: boolean
  lawnAreaSqFt: number | ''
  }

const PropertiesNew = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState<FormState>({
        name: '',
        type: '',
        description: '',
        location: '',
        city: '',
        pincode: '',
        address: '',
        landmark: '',
        builtYear: '',
        sizeSqFt: '',
        lotSizeSqFt: '',
        bhk: '',
        bathrooms: '',
        balconies: '',
        floors: '',
        furnishing: '',
        parkingSpots: '',
        hasNaturalLight: false,
        hasCrossVentilation: false,
        windowCount: '',
        ventilationType: '',
        ventilationFeatures: '',
        listingType: '',
        rentPricePerMonth: '',
        salePrice: '',
        securityDeposit: '',
        maintenanceFee: '',
        availabilityStatus: 'available',
        amenities: '',
        privateGarden: false,
        terrace: false,
        lawnAreaSqFt: '',
    })


    const [images, setImages] = useState<File[]>([])
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const requiredImages = useMemo(() => {
      if(form.type === "shop" || form.type === "plot") return 2;
      if (form.type) return 6;
      return 0;
    }, [form.type])

    const handleChange = (event:ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value, type, checked } = event.target as any

        setForm(f => ({
          ...f,
          [name] : type === "checkbox" ? checked : type === "number" ? Number(value) : value
        }))
    }

    const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      const limit = requiredImages || 6
      setImages(files.slice(0, limit));
    };

    const canSubmit = () => {
      if(!form.type || !form.city || !form.pincode) return false
      if(!form.sizeSqFt || !form.listingType) return false

      if(form.listingType === "rent" && !form.rentPricePerMonth) return false

      if(form.listingType === "sale" && !form.salePrice) return false

      if (requiredImages > 0 && images.length < requiredImages) return false;

      return true;
    }

    const submit = async (e: FormEvent) => {
      e.preventDefault()
      if (!canSubmit()) return
      try {
        setSubmitting(true)
        setError(null)
        const fd = new FormData()
        if (form.name){
          fd.append('name', form.name)
        }

        fd.append('type', String(form.type))
        fd.append('location', form.location)
        fd.append('city', form.city)
        fd.append('pincode', form.pincode)
        fd.append('sizeSqFt', String(form.sizeSqFt))
        fd.append('listingType', String(form.listingType))

        if (form.listingType === 'rent'){
          fd.append('rentPricePerMonth', String(form.rentPricePerMonth))
        } 

        if (form.listingType === 'sale'){
          fd.append('salePrice', String(form.salePrice))
        } 
        if (form.bhk){
          fd.append('bhk', String(form.bhk))
        } 
        if (form.parkingSpots){
          fd.append('parkingSpots', String(form.parkingSpots))
        } 
        if (form.floors){
          fd.append('floors', String(form.floors))
        } 
        fd.append('privateGarden', String(form.privateGarden))
        images.forEach((file) => fd.append('images', file))

        const res = await http.post('/properties',fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })

        const id = res.data?.data?._id
        if (id) navigate(`/properties/${id}`)
        else navigate('/properties')
      } catch (err: any) {
        const msg = err?.response?.data?.message || 'Failed to create property'
        setError(msg)
      } finally {
        setSubmitting(false)
      }
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-10 bg-pearl-bg text-pearl-text">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-pearl-subtle">New listing</p>
          <h1 className="font-display text-3xl sm:text-4xl mt-2">Create Property</h1>
          <p className="text-sm text-pearl-subtle mt-2">
            Fill in the property details to publish a new listing.
          </p>
        </div>
      </header>

      <form
        onSubmit={submit}
        className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6"
      >
        <section className="space-y-6">
          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-4">
            <h2 className="font-medium text-sm text-pearl-subtle">Basic information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
              <div>
                <label htmlFor="Name" className="block text-sm mb-1 text-pearl-subtle">Name (optional)</label>
                <input
                  type="text"
                  name="name"
                  id="Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <CustomSelect
                label="Type"
                value={form.type}
                onChange={(v) => setForm(f => ({ ...f, type: v }))}
                options={propertyTypes}
              />

              <div>
                <label htmlFor="Location" className="block text-sm mb-1 text-pearl-subtle">Location</label>
                <input
                  type="text"
                  id="Location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <div>
                <label htmlFor="City" className="block text-sm mb-1 text-pearl-subtle">City</label>
                <input
                  type="text"
                  name="city"
                  id="City"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <div>
                <label htmlFor="Pincode" className="block text-sm mb-1 text-pearl-subtle">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  id="Pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>
            </div>
          </div>

          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-4">
            <h2 className="font-medium text-sm text-pearl-subtle">Pricing & size</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
              <div>
                <label htmlFor="Size" className="block text-sm mb-1 text-pearl-subtle">Size (sq ft)</label>
                <input
                  type="text"
                  name="sizeSqFt"
                  id="Size"
                  value={form.sizeSqFt}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <CustomSelect
                label="Listing type"
                value={form.listingType}
                onChange={v => setForm(f => ({ ...f, listingType: v }))}
                options={listingTypes}
              />

              {form.listingType === "rent" && (
                <div>
                  <label htmlFor="Rent" className="block text-sm mb-1 text-pearl-subtle">Rent price (per month)</label>
                  <input
                    type="number"
                    name="rentPricePerMonth"
                    id="Rent"
                    value={form.rentPricePerMonth}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                  />
                </div>
              )}

              {form.listingType === "sale" && (
                <div>
                  <label htmlFor="Sale" className="block text-sm mb-1 text-pearl-subtle">Sale price</label>
                  <input
                    type="number"
                    name="salePrice"
                    id="Sale"
                    value={form.salePrice}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-4">
            <h2 className="font-medium text-sm text-pearl-subtle">Configuration</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-1">
              <div>
                <label htmlFor="BHK" className="block text-sm mb-1 text-pearl-subtle">BHK</label>
                <input
                  type="number"
                  name="bhk"
                  id="BHK"
                  value={form.bhk}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <div>
                <label htmlFor="ParkingSpots" className="block text-sm mb-1 text-pearl-subtle">Parking spots</label>
                <input
                  type="number"
                  name="parkingSpots"
                  id="ParkingSpots"
                  value={form.parkingSpots}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>

              <div>
                <label htmlFor="Floors" className="block text-sm mb-1 text-pearl-subtle">Floors</label>
                <input
                  type="number"
                  name="floors"
                  id="Floors"
                  value={form.floors}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id="PrivateGarden"
                name="privateGarden"
                checked={form.privateGarden}
                onChange={handleChange}
              />
              <label htmlFor="PrivateGarden" className="text-sm text-pearl-subtle">Private garden</label>
            </div>
          </div>

          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-4">
            <h2 className="font-medium text-sm text-pearl-subtle">Media</h2>

            <div className="space-y-2">
              <label htmlFor="Image" className="block text-sm mb-1 text-pearl-subtle">
                Images ({images.length}/{requiredImages})
              </label>
              <input
                id="Image"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFiles}
                className="block w-full text-sm text-pearl-subtle file:mr-3 file:py-2 file:px-4 file:rounded-full file:border file:border-pearl-border file:bg-pearl-mutedBtn file:text-pearl-text file:hover:bg-pearl-mutedHover"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm mt-2">{error}</p>
            )}
          </div>
        </section>

        <aside className="space-y-4 lg:pt-1">
          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-3">
            <h2 className="font-medium text-sm">Summary</h2>
            <p className="text-xs text-pearl-subtle">
              Once created, you can see this property on the Properties page and its detailed view.
            </p>

            <div className="mt-3 space-y-1 text-xs">
              <p><span className="text-pearl-subtle">Type:</span> <span>{form.type || '—'}</span></p>
              <p><span className="text-pearl-subtle">Location:</span> <span>{form.city || '—'}</span></p>
              <p><span className="text-pearl-subtle">Listing:</span> <span>{form.listingType || '—'}</span></p>
            </div>
          </div>

          <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 shadow-pearl space-y-3">
            <h2 className="font-medium text-sm">Actions</h2>
            <button
              disabled={!canSubmit() || submitting}
              className="w-full px-5 py-2.5 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium disabled:opacity-90"
            >
              {submitting ? "Creating..." : "Create Property"}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full px-5 py-2.5 rounded-full border border-pearl-border text-sm mt-2"
            >
              Cancel
            </button>
          </div>
        </aside>
      </form>
    </main>
  )
}

export default PropertiesNew
