import { baseApi } from "@/app/baseApi"
import { REFRESH_TOKEN } from "@/common/constants"
import type { LoginInputs } from "@/features/auth/lib/schemas"
import type { LoginResponse, MeResponse } from "./authApi.types"

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    me: build.query<MeResponse, void>({
      query: () => "auth/me",
    }),
    login: build.mutation<LoginResponse, LoginInputs>({
      query: (body) => ({
        url: "auth/simple/login",
        method: "POST",
        body: { ...body, accessTokenTTL: body.rememberMe ? "3d" : "30m" },
      }),
    }),
    logout: build.mutation<void, void>({
      query: () => ({
        url: "auth/simple/logout",
        method: "POST",
        body: { refreshToken: localStorage.getItem(REFRESH_TOKEN) },
      }),
    }),
  }),
})

export const { useMeQuery, useLoginMutation, useLogoutMutation } = authApi
