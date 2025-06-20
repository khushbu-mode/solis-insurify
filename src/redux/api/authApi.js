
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

    //OTP verification
    verifyOtp: builder.mutation({
      query: ({otp}) => ({
        url: '/auth/verify-otp-signup',
        method: 'POST',
        body: { otp},
      }),
    }),

    //OTP verification
    verifyOtpLogin: builder.mutation({
      query: ({ mobile, otp}) => ({
        url: '/auth/verify-otp-login',
        method: 'POST',
        body: { mobile, otp },
      }),
    }),


    // Resend OTP
    resendOtp: builder.mutation({
      query: ({ phone }) => ({
        url: '/auth/resend-otp',
        method: 'POST',
        body: { phone },
      }),
    }),


    // signup new agent
    signup: builder.mutation({
      query: ({ firstName, lastName, mobile, email, password }) => ({
        url: '/auth/send-otp-signup',
        method: 'POST',
        body: { firstName, lastName, mobile, email, password },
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
  useResendOtpMutation,
  useSignupMutation,
  useLogoutMutation,
} = authApi;
