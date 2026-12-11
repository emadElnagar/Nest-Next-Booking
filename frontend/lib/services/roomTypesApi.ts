import { api } from "./api";
import { RoomType } from "@/types/roomTypes";

export const roomTypesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get all room types
    getAllRoomTypes: builder.query<RoomType[], void>({
      query: () => "/room-types",
    }),
  }),
  overrideExisting: false,
});

export const { useGetAllRoomTypesQuery } = roomTypesApi;
