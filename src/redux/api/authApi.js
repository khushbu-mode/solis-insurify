
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '../../constant';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    // 🔐 Login (via phone + role)
    loginUser: builder.mutation({
      query: ({ mobile }) => ({
        url: '/auth/send-otp-login',
        method: 'POST',
        body: { mobile },
      }),
    }),

    //Sign up OTP verification
    verifyOtp: builder.mutation({
      query: ({otp}) => ({
        url: '/auth/verify-otp-signup',
        method: 'POST',
        body: { otp},
      }),
    }),

    //Login OTP verification
    verifyOtpLogin: builder.mutation({
      query: ({ mobile, otp}) => ({
        url: '/auth/verify-otp-login',
        method: 'POST',
        body: { mobile, otp },
      }),
    }),


    // signup new agent
    signup: builder.mutation({
      query: ({ firstName, lastName, mobile, email, password, referredByRmName }) => ({
        url: '/auth/send-otp-signup',
        method: 'POST',
        body: { firstName, lastName, mobile, email, referredByRmName },
      }),
    }),


    // 🚪 Logout
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useVerifyOtpMutation,
  useVerifyOtpLoginMutation,
  useSignupMutation,
  useLogoutMutation,
} = authApi;
