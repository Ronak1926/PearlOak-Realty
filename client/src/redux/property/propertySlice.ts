import {createSlice, current, PayloadAction} from '@reduxjs/toolkit'
import {http} from '@/lib/http'
import type { AppDispatch } from '@/redux/store'

export type ListingType = 'rent' | 'sale'

export interface Property {
    _id: string,
    owner?: {
        _id: string,
        username: string,
        avatar?: string
    }
    name?: string
    type: string
    description?: string
    location: string
    city: string
    pincode: string
    address?: string
    landmark?: string
    listingType: ListingType
    rentPricePerMonth?: number
    salePrice?: number
    securityDeposit?: number
    maintenanceFee?: number
    sizeSqFt: number
    bhk?: number
    bathrooms?: number
    balconies?: number
    floors?: number
    furnishing?: 'unfurnished' | 'semi-furnished' | 'fully-furnished'
    parkingSpots?: number
    availabilityStatus?: 'available' | 'sold' | 'occupied'
    amenities?: string[]
    builtYear?: number
    lotSizeSqFt?: number
    hasNaturalLight?: boolean
    hasCrossVentilation?: boolean
    windowCount?: number
    ventilationType?: 'natural' | 'mechanical' | 'both'
    ventilationFeatures?: string[]
    privateGarden?: boolean
    terrace?: boolean
    lawnAreaSqFt?: number
    images: { url: string }[]
    likesBy?: string[]
    createdAt?: string
}

export interface PropertyState {
    items: Property[] // all property 
    currentProperty?: Property | null // in a detail page make a current property
    listLoading: boolean // for all property
    detailLoading: boolean // for a single propertyy
    error: string | null // error for all 
    deleteLoading: boolean
}

const initialState: PropertyState = {
  items: [],
  currentProperty: null,
  listLoading: false,
  detailLoading: false,
  error: null,
  deleteLoading: false
}

const propertySlice = createSlice({
    name: 'property',
    initialState,
    reducers: {
        fetchPropertyListStart(state) {
            state.listLoading = true
            state.error = null
        },
        fetchPropertyListSuccess(state, action: PayloadAction<Property[]>) {
            state.items = action.payload
            state.listLoading = false
        },
        fetchPropertyListFailure(state, action:PayloadAction<string>){
            state.error = action.payload
            state.listLoading = false
        },

        fetchPropertyDetailStart(state) {
            state.detailLoading = true
            state.error = null
        },
        fetchPropertyDetailSuccess(state, action: PayloadAction<Property>) {
            state.currentProperty = action.payload
            state.detailLoading = false
        },
        fetchPropertyDetailFailure(state, action: PayloadAction<string>) {
            state.error = action.payload
            state.detailLoading = false
        },
        setCurrentPropertyFromList(state, action: PayloadAction<string>) {
            const found = state.items.find(p => p._id == action.payload)
            if(found) state.currentProperty = found
        },
        clearCurrentProperty(state) {
            state.currentProperty = null
        },
        removePropertyFromList(state, action: PayloadAction<string>) {
            state.items = state.items.filter(p => p._id !== action.payload)
            if (state.currentProperty?._id === action.payload) state.currentProperty = null
        },
        deletePropertyStart(state) {
            state.deleteLoading = true,
            state.error = null
        },
        deletePropertySuccess(state, action: PayloadAction<string>) {
            state.items = state.items.filter((item) => item._id !== action.payload)
            if (state.currentProperty?._id === action.payload){
                state.currentProperty = null
            }
            state.deleteLoading = false
        },
        deletePropertyFailure(state, action: PayloadAction<string>) {
            state.error = action.payload
            state.deleteLoading = false
        }
        
    },
})

export const {
  fetchPropertyListStart,
  fetchPropertyListSuccess,
  fetchPropertyListFailure,
  fetchPropertyDetailStart,
  fetchPropertyDetailSuccess,
  fetchPropertyDetailFailure,
  setCurrentPropertyFromList,
  clearCurrentProperty,
  removePropertyFromList,
  deletePropertyStart,
  deletePropertySuccess,
  deletePropertyFailure
} = propertySlice.actions

export default propertySlice.reducer

export const loadProperties = () => async(dispatch: AppDispatch) => {
    try {
        dispatch(fetchPropertyListStart())
        const res = await http.get('/properties')
        dispatch(fetchPropertyListSuccess(res.data?.data) || [])
    } catch (err: any) {
        const msg = err?.response?.data?.message || 'Failed to load properties'
        dispatch(fetchPropertyDetailFailure(msg))
    }
}

export const loadPropertyById = (id: string) => async(dispatch: AppDispatch) => {
    try{
        dispatch(fetchPropertyDetailStart())
        const res = await http.get(`/properties/${id}`)
        dispatch(fetchPropertyDetailSuccess(res.data?.data))
    } catch (e: any) {
        const msg = e?.response?.data?.message || 'Failed to load property'
        dispatch(fetchPropertyDetailFailure(msg))
    }
}

export const deletePropertyById = (id: string) => async(dispatch: AppDispatch) => {
    try {
        dispatch(deletePropertyStart())
        await http.delete(`/properties/${id}`)
        dispatch(deletePropertySuccess(id))
    } catch (err: any) {
        const msg = err?.response?.message || 'Failed to DeleteProperty'
        dispatch(deletePropertyFailure(msg))
    }
}