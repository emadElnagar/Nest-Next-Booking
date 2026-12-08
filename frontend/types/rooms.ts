export type Room = {
  id: string;
  roomNumber: string;
  type: string;
  isAvailable: boolean;
  bookings: object[];
  createdAt: Date;
  updatedAt: Date;
};

export type CreateRoom = Omit<
  Room,
  "id" | "bookings" | "createdAt" | "updatedAt"
>;

export type UpdateRoom = Partial<CreateRoom>;
