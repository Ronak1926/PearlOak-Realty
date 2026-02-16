import { BaseQueryFn, createApi } from "@reduxjs/toolkit/query/react";
import type { AxiosError, AxiosRequestConfig } from "axios";

import { http } from "@/lib/http";

interface AxiosBaseQueryArgs {
  url: string;
  method: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
}

const axiosBaseQuery =
  (): BaseQueryFn<AxiosBaseQueryArgs, unknown, unknown> =>
  async ({ url, method, data, params, headers }) => {
    try {
      let authHeaders = headers;
      try {
        const token = localStorage.getItem("token");
        if (token) {
          authHeaders = {
            ...(headers || {}),
            Authorization: `Bearer ${token}`,
            "x-auth-token": token,
          };
        }
      } catch {
        // ignore
      }

      const result = await http({ url, method, data, params, headers: authHeaders });
      return { data: result?.data?.data ?? result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError<unknown>;
      return {
        error: {
          status: err.response?.status || 500,
          data: err.response?.data || err.message,
        },
      };
    }
  };

type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type ChangePasswordResponse = {
  success: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

type MeResponse = {
  success: boolean;
  user?: unknown;
  message?: string;
};


type UpdateMeRequest = {
  username?: string;
  avatar?: string;
  fullName?: string;
  phone?: string;
  dob?: string;
  address?: string;
  bio?: string;
};

type UpdateMeResponse = {
  success: boolean;
  user?: unknown;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

type UploadAvatarResponse = {
  success: boolean;
  user?: unknown;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getMe: builder.query<MeResponse, void>({
      query: () => ({
        url: "/user/getme",
        method: "GET",
      }),
      providesTags: [{ type: "User", id: "ME" }],
    }),
    changePassword: builder.mutation<ChangePasswordResponse, ChangePasswordRequest>({
      query: (body) => ({
        url: "/user/change-password",
        method: "POST",
        data: body,
      }),
      invalidatesTags: [{ type: "User", id: "ME" }],
    }),
    updateMe: builder.mutation<UpdateMeResponse, UpdateMeRequest>({
      query:(body) => ({
        url: "/user/editme",
        method: 'PATCH',
        data: body
      }),
      invalidatesTags: [{ type: "User", id: "ME" }],
    }),
    uploadAvatar: builder.mutation<UploadAvatarResponse, FormData>({
      query: (body) => ({
        url: "/user/editme/avatar",
        method: "POST",
        data: body,
      }),
      invalidatesTags: [{ type: "User", id: "ME" }],
    })
  }),
});

export const { useGetMeQuery, useChangePasswordMutation, useUpdateMeMutation, useUploadAvatarMutation} = userApi;
