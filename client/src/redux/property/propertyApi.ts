import {BaseQueryFn, createApi} from '@reduxjs/toolkit/query/react'

import type { LikeBy, Property } from "@/shared/types";
import {http} from "@/lib/http"
import type {AxiosRequestConfig, AxiosError} from 'axios'
import type { RootState } from '../store'


const getLikeId = (like: LikeBy): string =>
    typeof like === "string" ? like : String(like?._id);

interface AxiosBaseQueryArgs {
    url: string
    method: AxiosRequestConfig['method']
    data?: AxiosRequestConfig['data']
    params?: AxiosRequestConfig['params']
    headers?: AxiosRequestConfig['headers']
}

const axiosBaseQuery = (): BaseQueryFn<AxiosBaseQueryArgs, unknown, unknown> => async ({url, method, data, params, headers}) => {
    try{
        const result = await http({url, method, data, params, headers})
        return { data: result?.data?.data ?? result.data}
    } catch (axiosError) {
        const err = axiosError as AxiosError<unknown>
        return {
            error: {
                status: err.response?.status || 500,
                data: err.response?.data || err.message,
            }
        }
    } 
    
}

export type PropertyFilterRequest = {
    page?: number
    limit?: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    owner?: string
    city?: string
    cities?: string[]
    location?: string
    pincode?: string
    types?: string[]
    listingTypes?: ('rent' | 'sale')[]
    availabilityStatuses?: ('available' | 'sold' | 'occupied')[]
    furnishings?: ('unfurnished' | 'semi-furnished' | 'fully-furnished')[]
    bhk?: number[]
    bathrooms?: number[]
    floors?: number[]
    priceMin?: number
    priceMax?: number
    rentMin?: number
    rentMax?: number
    saleMin?: number
    saleMax?: number
    sizeMin?: number
    sizeMax?: number
    lotSizeMin?: number
    lotSizeMax?: number
    privateGarden?: boolean
    terrace?: boolean
    hasNaturalLight?: boolean
    hasCrossVentilation?: boolean
    amenities?: string[]
    ventilationTypes?: ('natural' | 'mechanical' | 'both')[]
    postedSince?: string
}

export type PropertyFilterMeta = {
    page: number
    limit: number
    total: number
    totalPages: number
    sortBy: string
    sortOrder: 'asc' | 'desc'
}

export type PropertyFilterResponse = {
    items: Property[]
    meta?: PropertyFilterMeta
}

export const propertyApi = createApi({
    reducerPath: 'propertyApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['Property', 'propertyList'],
    endpoints: (builder) => ({ // buider is the function for the endpoint to make the mutation or query
        getProperties: builder.query<Property[], void>({
            query: () => ({url: '/properties', method: "GET"}),
            providesTags:(result) => result? [ 
                    ...result.map((property)=> ({
                        type: 'Property' as const,
                        id: property._id
                     })),// now provide tag to every property (so individual can refetch)
                     {type:'propertyList', id: "List"}
            ] : [{type:'propertyList', id: "List"}]
        }),

        // for a single property
        getProperty: builder.query<Property, string>({
            query:(id) => ({url:`/properties/${id}`, method: 'GET'}),
            providesTags:(_result, _err, id) => [{type: 'Property', id}]
        }),

        filterProperties: builder.query<PropertyFilterResponse, PropertyFilterRequest>({
            async queryFn(body) {
                try {
                    const res = await http.post('/properties/filter', body)
                    return {
                        data: {
                            items: (res.data?.data ?? []) as Property[],
                            meta: res.data?.meta as PropertyFilterMeta | undefined,
                        },
                    }
                } catch (err) {
                    const e = err as AxiosError<unknown>
                    return {
                        error: {
                            status: e.response?.status || 500,
                            data: e.response?.data || e.message,
                        },
                    }
                }
            },
            providesTags: (result) =>
                result?.items
                    ? [
                          ...result.items.map((property) => ({
                              type: 'Property' as const,
                              id: property._id,
                          })),
                          { type: 'propertyList', id: 'List' },
                      ]
                    : [{ type: 'propertyList', id: 'List' }],
        }),
        
        // create property

        createProperty: builder.mutation<Property, FormData>({
            query: (body:FormData) => ({
                url: `/properties`,
                method: 'POST',
                data: body,
                headers: {'Content-Type':'multipart/form-data'}
            }),
            invalidatesTags: [{type:'propertyList', id: "List"}]
        }),

        // update property

        updateProperty: builder.mutation<Property, {id:string, body: FormData}>({
            query: ({id, body}) => ({
                url: `/properties/${id}`,
                method: 'PATCH',
                data: body,
                headers: {'Content-Type':'multipart/form-data'}

            }),
            invalidatesTags:(_result, _err, {id}) => [
                {type: 'Property', id}, // refetch this property
                {type: 'propertyList', id: 'LIST'}// refetch the whole list
            ]
        }),


        // delete Property

        // ***** rule of thumb **** how to decide what will be the type of endpoints like {success: boolean}, string this 1)so first type will be the what does the api return, and 2) second type will be what does we pass or give to the api
        deleteProperty: builder.mutation<{success: boolean}, string>({
            query: (id) => ({url: `/properties/${id}`, method: "DELETE"}),

            invalidatesTags: (_result, _err, id) => [
                {type: 'Property', id},
                {type: "propertyList", id: 'LIST'}
            ]
        }),

        likeProperty: builder.mutation<Property, string>({
            query: (id) => ({url: `/properties/${id}/like`, method: "POST"}),
            async onQueryStarted(id, {dispatch, queryFulfilled, getState}) { 
                const state = getState() as RootState
                const me = state.user.currentUser?._id;
                if(!me) return

                const patchDetail = dispatch(
                    propertyApi.util.updateQueryData("getProperty", id, (draft) => {
                        if (!draft) return;

                        const list = (draft.likesBy ??= [] as LikeBy[]);

                        const alreadyLiked = list.some((user) => getLikeId(user) === String(me));
                        if (!alreadyLiked) {
                        list.push(String(me));
                        }
                    })
                );
                const patchList = dispatch(
                    propertyApi.util.updateQueryData('getProperties', undefined, (draft) => {
                        const property = draft.find((p) => p._id === id)
                        if(!property) return
                        const list = (property.likesBy ??= [] as LikeBy[]) 
                        const alreadyLiked = list.some((user) => getLikeId(user) === String(me));

                        if (!alreadyLiked) {
                            list.push(String(me))
                        }
                    })
                );
                try{
                    await queryFulfilled
                } catch{
                    patchDetail.undo()
                    patchList.undo()
                }
            },
            invalidatesTags: (_result, _error, id) => [
                {type: "Property", id},
                {type: "propertyList", id:"LIST"}
            ]
        }),

        unlikeProperty: builder.mutation<Property, string>({
        query: (id) => ({
            url: `/properties/${id}/like`, 
            method: "DELETE"
        }),

        async onQueryStarted(id, { dispatch, queryFulfilled, getState }) {
            const me = (getState() as RootState).user.currentUser?._id;
            if (!me) return;

            const patchDetail = dispatch(
            propertyApi.util.updateQueryData("getProperty", id, (draft) => {
                if (!draft) return;
                draft.likesBy = draft.likesBy?.filter((u) => getLikeId(u) !== String(me));
            })
            );

            const patchList = dispatch(
            propertyApi.util.updateQueryData("getProperties", undefined, (list) => {
                const item = list.find((p) => p._id === id);
                if (!item) return;
                item.likesBy = item.likesBy?.filter((u) => getLikeId(u) !== String(me));
            })
            );

            try {
                await queryFulfilled;
            } catch {
                patchDetail.undo();
                patchList.undo();
            }
        },  
        }),

     
    })
    
})

export const {
    useGetPropertiesQuery,
    useGetPropertyQuery,
    useFilterPropertiesQuery,
    useCreatePropertyMutation,
    useUpdatePropertyMutation,
    useDeletePropertyMutation,
    useLikePropertyMutation,
    useUnlikePropertyMutation
} = propertyApi

/*
url

The endpoint you're calling.

url: '/properties/123'

✔ method

HTTP method.

method: 'GET' | 'POST' | 'PUT' | 'DELETE'

✔ data

Body of the request (only for POST/PUT/PATCH).

data: { name: 'New House' }

✔ params

Query parameters (?page=1&limit=10)

params: { page: 1, limit: 10 }


Axios converts it into:

/properties?page=1&limit=10

✔ headers

Custom headers (e.g. Authorization)

headers: { Authorization: 'Bearer JWT' }

why that format because rtk expects in data or error format
]


This is a callback function that RTK Query calls after the mutation runs.

RTK Query automatically supplies three arguments to this function:

(result, error, arg)


We named them:

(_result, _err, id)


But you can name them anything.

✅ Where do result, error, arg come from?

RTK Query mutation functions always call invalidatesTags with these:

Parameter	Meaning
result	The API response returned from the server (data).
error	The error if request failed.
arg	The argument passed into mutation when called.

Example:

const [deleteProperty] = useDeletePropertyMutation()

deleteProperty("12345")


Here:

result = response from DELETE request

error = error (if any)

arg = "12345" (the property ID you passed)

So RTK Query automatically puts "12345" into the 3rd argument.

That's why in your code:

(_result, _err, id)


id is the property ID.

✅ Why prefix with _ (like _result or _err)?

This means:

We receive them,

But we don’t use them,

So we prefix with _ to avoid TypeScript/ESLint unused-variable warnings.

✅ So what does this line mean?
invalidatesTags: (_result, _err, id) => [
  { type: 'Property', id },
  { type: 'PropertyList', id: 'LIST' },
]

*/



/* 
  optimistic updates

  Here is the clearest, simplest, and most accurate explanation of:

✔️ onQueryStarted
✔️ its arguments
✔️ why the second argument is an object
✔️ what propertyApi.util.updateQueryData is
✔️ what draft is
✔️ why we use try/catch
✔️ how everything works together in optimistic updates
✅ 1. What is onQueryStarted?

onQueryStarted is a special lifecycle hook in RTK Query that runs as soon as a mutation is triggered, before the server responds.

You use it when you want to:

✔️ Update the UI instantly (Optimistic UI)
✔️ Read current state (getState)
✔️ Update cached queries manually
✔️ Undo changes if the server request fails

It runs exactly when the mutation starts, NOT when the response comes.

✅ 2. onQueryStarted arguments

onQueryStarted(arg, api)
It always gets exactly two parameters.

Argument 1 → arg

This is whatever you passed into the mutation hook.

Example:

const [likeProperty] = useLikePropertyMutation()
likeProperty("123")


Then in onQueryStarted:

onQueryStarted(id) {
   id === "123"
}


So you don't decide this — RTK Query automatically gives you the same value.

Argument 2 → { dispatch, queryFulfilled, getState }

This is ALWAYS an object with fixed keys:

✔️ dispatch

You use this to manually modify cache (updateQueryData).

✔️ queryFulfilled

A promise that resolves when the actual server request finishes
(success OR failure).

✔️ getState

Gives you access to Redux store to read data like user ID.

You do NOT decide these keys. RTK Query requires this shape.

✅ 3. What is propertyApi.util.updateQueryData?

This is the MOST important part.

RTK Query stores your API responses in an internal cache, and this function lets you manually modify that cache.

Meaning:

✔️ Change the existing cached data
✔️ Without waiting for API response
✔️ Instantly update the UI

This is how optimistic updates work.

✅ 4. Syntax of updateQueryData
propertyApi.util.updateQueryData(endpointName, args, recipeFn)

endpointName

The name of the query you want to edit.

Examples:

"getProperty"

"getProperties"

args

The same arguments that the query uses.

If your query looks like this:

getProperty: builder.query<Property, string>({
  query: (id) => `/properties/${id}`,
})


Then:

updateQueryData("getProperty", "123", draft => {})


If your query takes no args:

getProperties: builder.query<Property[], void>({
  ...
})


Then use:

updateQueryData("getProperties", undefined, draft => {})

recipeFn (draft)

This uses Immer (same as Redux Toolkit slices).

draft is a mutable version of your cached response.

You modify it normally:

draft.likedBy.push(me)


RTK Query converts it to immutable updates magically.

✅ 5. What is draft?

draft is a live, mutable clone of the cached API result.

You can mutate it directly:

draft.value++
draft.items.push(item)
draft.name = "New Name"


RTK Query handles immutability for you.

✅ 6. Why do we use try/catch?

Because optimistic update means:

👉 We update UI BEFORE the server confirms success

But the request might fail (network error, server error, unauthorized).

So:

✔️ If server request succeeds — keep changes
✔️ If server request fails — roll back changes

That’s why we write:

const patch = dispatch(updateQueryData(...))

try {
   await queryFulfilled
} catch {
   patch.undo()   // rollback the UI
}


*/