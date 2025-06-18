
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
      query: ({ phone, role }) => ({
        url: '/auth/login',
        method: 'POST',
        body: { phone, role },
      }),
    }),

    //OTP verification
    verifyOtp: builder.mutation({
      query: ({ phone, otp, role }) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: { phone, otp, role },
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
      query: ({ name, email, phone, password, role }) => ({
        url: '/auth/signup',
        method: 'POST',
        body: { name, email, phone, password, role },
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
  useResendOtpMutation,
  useSignupMutation,
  useLogoutMutation,
} = authApi;
