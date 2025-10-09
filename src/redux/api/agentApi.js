import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '../../constant';
import Cookies from 'js-cookie';

export const agentApi = createApi({
  reducerPath: 'agentApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = Cookies.get('authToken'); // ✅ Ensure your login sets 'authToken'
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['PospFlag'], // ✅ add tags so we can invalidate later
  endpoints: (builder) => ({
    getBankDetails: builder.query({
      query: () => '/agent/bank-details',
    }),
    submitBankDetails: builder.mutation({
      query: (formData) => ({
        url: '/agent/bank-details',
        method: 'POST',
        body: formData,
      }),
    }),
    submitKyc: builder.mutation({
      query: (data) => ({
        url: '/agent/submit-kyc',
        method: 'POST',
        body: data,
      }),
    }),
    uploadKyc: builder.mutation({
      query: (formData) => ({
        url: '/agent/upload-kyc',
        method: 'POST',
        body: formData,
      }),
    }),
    getSettings: builder.query({
      query: () => '/agent/settings',
    }),
    updateSettings: builder.mutation({
      query: (data) => ({
        url: '/agent/settings',
        method: 'PUT',
        body: data,
      }),
    }),

    //patchBankApi
    updateBankDetails: builder.mutation({
      query: (formData) => ({
        url: '/agent/bank-details',
        method: 'PATCH',
        body: formData,
      }),
      invalidatesTags: ['BankDetails'],
    }),


    //patchUploadKyc
    uploadKyc: builder.mutation({
      query: (formData) => ({
        url: '/agent/upload-kyc',
        method: 'PATCH',
        body: formData, // ← FormData directly
      }),
    }),



    // ✅ Add POSP flag mutation
    updatePospFlag: builder.mutation({
      query: ({ agentId, isExistingPosp }) => ({
        url: `/agent/${agentId}/posp-flag`,
        method: 'POST', // backend expects POST
        body: isExistingPosp !== undefined ? { isExistingPosp } : {},
      }),
      invalidatesTags: ['PospFlag'],
    }),
  }),
});

export const {
  useGetBankDetailsQuery,
  useSubmitBankDetailsMutation,
  useSubmitKycMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useUpdateBankDetailsMutation,
  useUploadKycMutation,
  useUpdatePospFlagMutation, // ✅ now you can import this in WelcomeModal
} = agentApi;
