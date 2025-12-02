const propertyTypes = ['bungalow','flat','villa','commercial','shop','plot'] as const
const listingTypes = ['rent', 'sell'] as const

type propertyType = typeof propertyTypes[number]
type ListingType = typeof listingTypes[number]

const PropertiesNew = () => {
  return (
    <div>
      
    </div>
  )
}

export default PropertiesNew
