export type RoomType = {
  id: string;
  name: string;
  bedType: string;
  capacity: number;
  price: number;
  maxChildren: number;
  description: string;
  amenities: string[];
  images: string[];
  rooms: [];
};

export type CreateRoomType = Omit<RoomType, "rooms">;

export type UpdateRoomType = Partial<CreateRoomType>;
