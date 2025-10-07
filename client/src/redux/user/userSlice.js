import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentUser: null,
    error: {}, // fieldErrors object or general error
    loading: false,
}

const userSlice = createSlice({
    name:'user',
    initialState,
    reducers: {
        signInStart: (state) => {
            state.loading = true
        },
        signInSuccess: (state, action) => {
            state.currentUser = action.payload;
            state.loading = false;
            state.error = null;
        },
        signInFailure: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },
        clearError: (state) => {
            state.error = {};
        },
        clearFieldError: (state, action) => {
            const key = action.payload;
            if (state && state.error && typeof state.error === 'object') {
                const { [key]: _removed, ...rest } = state.error;
                state.error = rest;
            }
        },
        signOut: (state) => {
            state.currentUser = null;
            state.loading = false;
            state.error = {};
        }
    }
})

export const {signInStart, signInSuccess, signInFailure, clearError, clearFieldError, signOut} = userSlice.actions;
export default userSlice.reducer;