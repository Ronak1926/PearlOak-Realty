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
    createdAt?: string
}

export interface PropertyState {
    items: Property[] // all property 
    current?: Property | null // in a detail page make a current property
    listLoading: boolean // for all property
    detailLoading: boolean // for a single propertyy
    error: string | null // error for all 
    deleteLoading: boolean
}

const initialState: PropertyState = {
  items: [],
  current: null,
  listLoading: false,
  detailLoading: false,
  error: null,
  deleteLoading: false
}

const propertySlice = createSlice({
    name: 'property',
    initialState,
    reducers: {
        fetchListStart(state) {
            state.listLoading = true
            state.error = null
        },
        fetchListSuccess(state, action: PayloadAction<Property[]>) {
            state.items = action.payload
            state.listLoading = false
        },
        fetchListFailure(state, action:PayloadAction<string>){
            state.error = action.payload
            state.listLoading = false
        },

        fetchDetailStart(state) {
            state.detailLoading = true
            state.error = null
        },
        fetchDetailSuccess(state, action: PayloadAction<Property>) {
            state.current = action.payload
            state.detailLoading = false
        },
        fetchDetailFailure(state, action: PayloadAction<string>) {
            state.error = action.payload
            state.detailLoading = false
        },
        setCurrentFromList(state, action: PayloadAction<string>) {
            const found = state.items.find(p => p._id == action.payload)
            if(found) state.current = found
        },
        clearCurrent(state) {
            state.current = null
        },
        removeFromList(state, action: PayloadAction<string>) {
            state.items = state.items.filter(p => p._id !== action.payload)
            if (state.current?._id === action.payload) state.current = null
        },
        deleteStartProperty(state) {
            state.deleteLoading = true,
            state.error = null
        },
        deleteSuccessProperty(state, action: PayloadAction<string>) {
            state.items = state.items.filter((item) => item._id !== action.payload)
            if (state.current?._id === action.payload){
                state.current = null
            }
            state.deleteLoading = false
        },
        deleteFailure(state, action: PayloadAction<string>) {
            state.error = action.payload
            state.deleteLoading = false
        }
        
    },
})

export const {
  fetchListStart,
  fetchListSuccess,
  fetchListFailure,
  fetchDetailStart,
  fetchDetailSuccess,
  fetchDetailFailure,
  setCurrentFromList,
  clearCurrent,
  removeFromList,
  deleteStartProperty,
  deleteSuccessProperty,
  deleteFailure
} = propertySlice.actions

export default propertySlice.reducer

export const loadProperties = () => async(dispatch: AppDispatch) => {
    try {
        dispatch(fetchListStart())
        const res = await http.get('/properties')
        dispatch(fetchListSuccess(res.data?.data) || [])
    } catch (err: any) {
        const msg = err?.response?.data?.message || 'Failed to load properties'
        dispatch(fetchDetailFailure(msg))
    }
}

export const loadPropertyById = (id: string) => async(dispatch: AppDispatch) => {
    try{
        dispatch(fetchDetailStart())
        const res = await http.get(`/properties/${id}`)
        dispatch(fetchDetailSuccess(res.data?.data))
    } catch (e: any) {
        const msg = e?.response?.data?.message || 'Failed to load property'
        dispatch(fetchDetailFailure(msg))
    }
}

export const deletePropertyById = (id: string) => async(dispatch: AppDispatch) => {
    try {
        dispatch(deleteStartProperty())
        await http.delete(`/properties/${id}`)
        dispatch(deleteSuccessProperty(id))
    } catch (err: any) {
        const msg = err?.response?.message || 'Failed to DeleteProperty'
        dispatch(deleteFailure(msg))
    }
}