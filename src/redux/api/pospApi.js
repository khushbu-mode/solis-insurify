import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '../../constant';
import Cookies from 'js-cookie';

export const authApi = createApi({
  reducerPath: 'pospApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      let token = getState().auth?.token;      
      if (!token) token = Cookies.get('authToken');      
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // 👇 POSP Training: multipart
    submitTrainingMaterial: builder.mutation({
      query: (formData) => ({
        url: '/agent/posp/training',
        method: 'POST',
        body: formData, // This must be a FormData object!
        formData: true, // important for RTK Query to send as multipart/form-data
      }),
    }),
    
  }),
});

export const { useSubmitTrainingMaterialMutation } = authApi;