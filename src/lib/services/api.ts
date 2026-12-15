import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { User } from './types/Users';

export const exampleApi = createApi({
  reducerPath: 'exampleApi',
  // Relative URL: the browser calls this app's own route handler
  // (src/app/api/users/route.ts), so no env variable or CORS setup is needed.
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => 'users',
    }),
  }),
});

export const { useGetUsersQuery } = exampleApi;
