import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from '../../constant';
import Cookies from 'js-cookie';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = Cookies.get('authToken');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Profile', 'PospFlag'],
  endpoints: (builder) => ({
    // ✅ Get current profile
    getProfileAgent: builder.query({
      query: () => 'agent/me',
      providesTags: ['Profile'],
    }),

    // ✅ Update profile
    updateProfile: builder.mutation({
      query: (body) => ({
        url: 'agent/edit-profile',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Profile'],
    }),

    // ✅ Fetch POSP flag by userId
    getPospFlag: builder.query({
      query: (userId) => `agent/${userId}/posp-flag`,
      providesTags: ['PospFlag'],
    }),
  }),
});

// ✅ make sure to export this!
export const {
  useGetProfileAgentQuery,
  useUpdateProfileMutation,
  useGetPospFlagQuery, // <--- this was missing
} = profileApi;
