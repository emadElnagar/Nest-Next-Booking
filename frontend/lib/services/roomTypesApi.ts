import { api } from "./api";
import { RoomType } from "@/types/roomTypes";

export const roomTypesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Create a new room type
    createRoomType: builder.mutation<RoomType, Partial<RoomType>>({
      query: (roomType: Partial<RoomType>) => ({
        url: "/room-types",
        method: "POST",
        body: roomType,
      }),
      invalidatesTags: [{ type: "RoomTypes", id: "LIST" }],
    }),

    // Get all room types
    getAllRoomTypes: builder.query<RoomType[], void>({
      query: () => "/room-types",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "RoomTypes" as const,
                id,
              })),
              { type: "RoomTypes" as const, id: "LIST" },
            ]
          : [{ type: "RoomTypes" as const, id: "LIST" }],
    }),

    // Get a single room type
    getRoomType: builder.query<RoomType, string>({
      query: (id) => `/room-types/${id}`,
      providesTags: (_result, _error, id) => [{ type: "RoomTypes", id }],
    }),

    // Update a room type
    updateRoomType: builder.mutation<
      RoomType,
      { id: string; data: Partial<RoomType> }
    >({
      query: ({ id, data }) => ({
        url: `/room-types/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "RoomTypes", id },
        { type: "RoomTypes", id: "LIST" },
      ],
    }),

    // Delete a room type
    deleteRoomType: builder.mutation({
      query: (id: string) => ({
        url: `/room-types/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "RoomTypes", id },
        { type: "RoomTypes", id: "LIST" },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAllRoomTypesQuery,
  useCreateRoomTypeMutation,
  useGetRoomTypeQuery,
  useUpdateRoomTypeMutation,
  useDeleteRoomTypeMutation,
} = roomTypesApi;
