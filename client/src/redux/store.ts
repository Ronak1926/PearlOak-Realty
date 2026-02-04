import { combineReducers, configureStore } from '@reduxjs/toolkit'
import userReducer from './user/userSlice'
import propertyReducer from './property/propertySlice'
import storage from 'redux-persist/lib/storage'
import { persistReducer, persistStore } from 'redux-persist'
import { propertyApi } from './property/propertyApi'

const rootReducer = combineReducers({
  user: userReducer,
  property: propertyReducer,
  [propertyApi.reducerPath]: propertyApi.reducer // this propertyAPi.reducer means this slice rtk query generate by it self so we are just tellingg it to store here with the reducerpath as a key
})

const persistConfig = {
  key: 'root',
  storage,
  version: 2,
  blacklist: [propertyApi.reducerPath],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  devTools: true, // this is enough!
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(propertyApi.middleware), // now this middleware will is of rtkquery and it will add the auto refetching, invalidation of tags, and caching of data
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
