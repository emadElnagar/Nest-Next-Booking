import { api } from "./api";
import { CreateRoom, Room, UpdateRoom } from "@/types/rooms";

export const roomsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Create a new room
    createRoom: builder.mutation<Room, CreateRoom>({
      query: (room: CreateRoom) => ({
        url: "/rooms",
        method: "POST",
        body: room,
      }),
      invalidatesTags: [{ type: "Rooms", id: "LIST" }],
    }),

    // Get all rooms
    getAllRooms: builder.query<Room[], void>({
      query: () => "/rooms",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Rooms" as const,
                id,
              })),
              { type: "Rooms" as const, id: "LIST" },
            ]
          : [{ type: "Rooms" as const, id: "LIST" }],
    }),

    // Get a single room
    getRoom: builder.query<Room, string>({
      query: (id) => `/rooms/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Rooms", id }],
    }),

    // Update a room
    updateRoom: builder.mutation<Room, { id: string; data: UpdateRoom }>({
      query: ({ id, data }) => ({
        url: `/rooms/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Rooms", id },
        { type: "Rooms", id: "LIST" },
      ],
    }),

    // Delete a room
    deleteRoom: builder.mutation({
      query: (id: string) => ({
        url: `/rooms/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Rooms", id },
        { type: "Rooms", id: "LIST" },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateRoomMutation,
  useGetAllRoomsQuery,
  useGetRoomQuery,
  useUpdateRoomMutation,
  useDeleteRoomMutation,
} = roomsApi;
