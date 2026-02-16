import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  _id?: string
  username?: string
  email?: string
  fullName?: string
  phone?: string
  dob?: string
  address?: string
  bio?: string
  avatar?: string
  authProvider?: 'local' | 'google'
}

export interface UserState {
  currentUser: User | null
  error: Record<string, string[] | string> | null | undefined
  loading: boolean
}

const initialState: UserState = {
  currentUser: null,
  error: {},
  loading: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    signInStart: (state) => {
      state.loading = true
    },
    signInSuccess: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload
      state.loading = false
      state.error = null
    },
    signInFailure: (state, action: PayloadAction<UserState['error']>) => {
      state.error = action.payload
      state.loading = false
    },
    clearError: (state) => {
      state.error = {}
    },
    clearFieldError: (state, action: PayloadAction<string>) => {
      const key = action.payload
      if (state && state.error && typeof state.error === 'object') {
        const record = state.error as Record<string, string[] | string>
        const { [key]: _removed, ...rest } = record
        state.error = rest
      }
    },
    signOut: (state) => {
      state.currentUser = null
      state.loading = false
      state.error = {}
    },
  },
})

export const { signInStart, signInSuccess, signInFailure, clearError, clearFieldError, signOut } = userSlice.actions
export default userSlice.reducer
