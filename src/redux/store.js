import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './api/authApi';
import { profileApi } from './api/profileApi';
import { agentApi } from './api/agentApi';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [agentApi.reducerPath]: agentApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      profileApi.middleware,
      agentApi.middleware
    ),
});
