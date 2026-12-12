import { api } from "./api";
import { RoomType } from "@/types/roomTypes";

export const roomTypesApi = api.injectEndpoints({
  endpoints: (builder) => ({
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
  }),
  overrideExisting: false,
});

export const { useGetAllRoomTypesQuery } = roomTypesApi;
