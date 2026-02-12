// @/services/jsonPlaceholderApi.ts

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { PROXY_API_URL } from '@/utils/constants';

export const jsonPlaceholderApi = createApi({
  reducerPath: 'jsonPlaceholderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: PROXY_API_URL,
  }),
  endpoints: builder => ({
    // Query and fetch posts
    getUsers: builder.query({
      query: () => '/users',
    }),
    getSingleUser: builder.query({
      query: userId => `/users/${userId}`,
    }),
    // Query and fetch posts by user id (userId is a path parameter) example usecase when path parameters are to be included in the query.
    // N/B: use backticks to include path parameters in the query (not single quotes).
    // getPosts: builder.query({
    //   query: (userId: number) => `posts/${userId}`,
    // }),

    createPost: builder.mutation({
      query: newPost => ({
        url: 'posts',
        method: 'POST',
        body: newPost,
      }),
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetSingleUserQuery,
  useCreatePostMutation,
} = jsonPlaceholderApi;
