import {BaseQueryFn, createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

import type {ListingType, Property} from './propertySlice'
import {http} from "@/lib/http"
import type {AxiosRequestConfig, AxiosError} from 'axios'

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
        const err = axiosError as AxiosError<any>
        return {
            error: {
                status: err.response?.status || 500,
                data: err.response?.data || err.message,
            }
        }
    } 
    
}

export const propertyApi = createApi({
    reducerPath: 'propertyApi',
    baseQuery: axiosBaseQuery(),
    tagTypes: ['Property', 'propertyList'],
    endpoints: (builder) => ({
        getProperties: builder.query<Property[], void>({
            query: () => ({url: '/properties', method: "GET"}),
            // now here that result come from the axios How? so look this query make the useGetPropertiesQuery so when this hook runs it call the query which is url:'/properties' and method: 'get' okay now this will it will be as a obj {url: '/properties', method: "GET"} like this, now rtk passes that object to the axiosBaseQuery and from there it call the backend and store as a const result so....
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
        }) 


    })
    
})

export const {
    useGetPropertiesQuery,
    useGetPropertyQuery,
    useCreatePropertyMutation,
    useUpdatePropertyMutation,
    useDeletePropertyMutation
} = propertyApi

/* 
Note : RTK does not know the axios so we provided the information to the axiosBaseQuery that can run any type of http request so to use axios we created that custom wrapper so it convert the axios request in that way so rtk query can understand it

so first 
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

why that formate becuase rtk expact in data or error formate

*/


/* 


Great — let me explain exactly what that means, how RTK Query passes parameters into invalidatesTags, and why _result, _err, id exist.

✅ What is this function?
invalidatesTags: (_result, _err, id) => [
  { type: 'Property', id },
  { type: 'PropertyList', id: 'LIST' },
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