import { ChangeEvent, FormEvent, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { CustomSelect } from "@/components/CustomSelect"
import {http} from "@/lib/http"

const propertyTypes = ['bungalow','flat','villa','commercial','shop','plot'] as const
const listingTypes = ['rent', 'sale'] as const

type PropertyType = typeof propertyTypes[number]
type ListingType = typeof listingTypes[number]

interface FormState {
  name: string
  type: PropertyType | ''
  location: string
  city: string
  pincode: string
  sizeSqFt: number | ''        // number input
  listingType: ListingType | ''
  rentPricePerMonth: number | ''  // number input
  salePrice: number | ''          // number input
  bhk: number | ''                // number input
  parkingSpots: number | ''       // number input
  floors: number | ''             // number input
  privateGarden: boolean
}

const PropertiesNew = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState<FormState>({
        name: '',
        type: '',
        location: '',
        city: '',
        pincode: '',
        sizeSqFt: '',
        listingType: '',
        rentPricePerMonth: '',
        salePrice: '',
        bhk: '',
        parkingSpots: '',
        floors: '',
        privateGarden: false,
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
    <main className="max-w-4xl mx-auto px-4 py-8 bg-pearl-bg text-pearl-text">
        <h1 className="font-display text-3xl">Create Property</h1>

        <form onSubmit={submit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
                <label htmlFor="Name" className="block text-sm mb-1">Name(optional)</label>
                <input
                  type="text"
                  name="name"
                  id="Name"
                  value={form.name}
                  onChange={handleChange} className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary" 
                />
            </div>
            
            <CustomSelect
              label="Type"
              value={form.type}
              onChange={(v) => setForm(f => ({ ...f, type: v }))}
              options={propertyTypes}
            />

            <div>
              <label
              htmlFor="Location" className="block text-sm mb-1">Location</label>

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
              <label htmlFor="City" className="block text-sm mb-1">
                City
              </label>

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
              <label htmlFor="Pincode" className="block text-sm mb-1">
                Pincode
              </label>

              <input 
                type="text"
                name="pincode" 
                id="Pincode"
                value={form.pincode}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
              />
            </div>


            <div>
              <label htmlFor="Size" className="block text-sm mb-1">
                Size (sq ft)
              </label>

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
              label="Listing Type"
              value={form.listingType}
              onChange={v => setForm(f => ({...f, listingType: v}))}
              options={listingTypes}
              />

            {form.listingType === "rent" && (
              <div>
                <label htmlFor="Rent" className="block text-sm mb-1">
                Rent Price
              </label>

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
                <label htmlFor="Sale" className="block text-sm mb-1">
                Sale Price
              </label>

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

            <div>
              <label htmlFor="BHK">BHK</label>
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
              <label htmlFor="ParkingSpots">Parking Spots</label>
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
              <label htmlFor="Floors">Floors</label>
               <input 
                type="number"
                name="floors" 
                id="Floors"
                value={form.floors}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="PrivateGarden"
                name="privateGarden"
                checked={form.privateGarden}
                onChange={handleChange}
              />
              <label htmlFor="PrivateGarden">Private Garden</label>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="Image" className="block text-sm mb-1">
                Images ({images.length}/{requiredImages})
                </label> 

                <input 
                  type="file"
                  multiple accept="image/*"
                  onChange={handleFiles} />
            </div>

            {error && (
              <p className="sm:col-span-2 text-red-400">{error}</p>
            )}

          <div className="sm:col-span-2 mt-4">
          <button
            disabled={!canSubmit() || submitting}
            className="px-5 py-2.5 rounded-full bg-pearl-primary hover:bg-pearl-primaryHover text-pearl-bg font-medium disabled:opacity-90 mr-3"
          >
            {submitting ? "Creating..." : "Create Property"}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="px-5 py-2.5 rounded-full border border-pearl-border">Cancel</button>
        </div>
  

        </form>
    </main>
  )
}

export default PropertiesNew
