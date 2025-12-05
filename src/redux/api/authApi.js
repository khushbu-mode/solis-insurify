
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '../../constant';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  refetchOnMountOrArgChange: false,
  refetchOnFocus: false,
  refetchOnReconnect: false,
  endpoints: (builder) => ({
    // 🔐 Login (via email)
    loginUser: builder.mutation({
      query: ({ email }) => ({
        url: '/auth/send-otp-login',
        method: 'POST',
        body: { email },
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
      query: ({ email, otp}) => ({
        url: '/auth/verify-otp-login',
        method: 'POST',
        body: { email, otp },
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
    
  }),
});

export const {
  useLoginUserMutation,
  useVerifyOtpMutation,
  useVerifyOtpLoginMutation,
  useSignupMutation,
} = authApi;
