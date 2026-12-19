"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { BedDouble, Users, ImagePlus, Trash2, Plus, Check } from "lucide-react";
import { useCreateRoomTypeMutation } from "@/lib/services/roomTypesApi";

type RoomTypeFormValues = {
  name: string;
  bedType: string;
  capacity: number;
  price: number;
  allowedChildren: number;
  description: string;
  amenities: string[];
};

const amenitiesList = [
  "Free Wi-Fi",
  "Air Conditioning",
  "TV",
  "Mini Bar",
  "Room Service",
  "Breakfast",
  "Sea View",
  "Balcony",
  "Bathtub",
  "Swimming Pool",
];

export default function CreateRoomType({ amenities }: { amenities: string[] }) {
  const [createRoomType, { isLoading }] = useCreateRoomTypeMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RoomTypeFormValues>({
    defaultValues: {
      name: "",
      bedType: "",
      capacity: 1,
      price: 0,
      allowedChildren: 0,
      description: "",
      amenities: [],
    },
  });

  const selectedAmenities = watch("amenities");

  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imageError, setImageError] = useState("");

  const toggleAmenity = (amenity: string) => {
    const updated = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((item) => item !== amenity)
      : [...selectedAmenities, amenity];

    setValue("amenities", updated, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    if (images.length + files.length > 6) {
      setImageError("You can upload a maximum of 6 images.");
      e.target.value = "";
      return;
    }

    const invalidFile = files.find(
      (file) => !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024,
    );

    if (invalidFile) {
      setImageError("Images must be valid image files under 5 MB.");
      e.target.value = "";
      return;
    }

    const previews = files.map((file) => URL.createObjectURL(file));

    setImages((prev) => [...prev, ...previews]);
    setImageFiles((prev) => [...prev, ...files]);
    setImageError("");
    e.target.value = "";
  };

  const removeImage = (index: number) => {
    URL.revokeObjectURL(images[index]);

    setImages((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: RoomTypeFormValues) => {
    if (imageFiles.length < 3 || imageFiles.length > 6) {
      setImageError("Please upload between 3 and 6 images.");
      return;
    }

    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("bedType", data.bedType);
    formData.append("capacity", String(data.capacity));
    formData.append("price", String(data.price));
    formData.append("allowedChildren", String(data.allowedChildren));
    formData.append("description", data.description);

    data.amenities.forEach((amenity) => {
      formData.append("amenities", amenity);
    });

    imageFiles.forEach((file) => {
      formData.append("images", file);
    });

    await createRoomType(
      formData as unknown as Parameters<typeof createRoomType>[0],
    ).unwrap();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* BASIC INFORMATION */}
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Enter the main details of the room.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* ROOM NAME */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Room Name
            </label>

            <input
              type="text"
              placeholder="Enter room name"
              className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
              {...register("name", {
                required: "Room name is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters",
                },
              })}
            />

            {errors.name && (
              <p className="mt-2 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* BED TYPE */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Bed Type
            </label>

            <div className="relative">
              <BedDouble
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600"
              />

              <select
                defaultValue=""
                className="h-14 w-full appearance-none rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-gray-900 outline-none transition focus:border-yellow-500 focus:bg-white"
                {...register("bedType", {
                  required: "Please select bed type",
                })}
              >
                <option value="" disabled>
                  Select bed type
                </option>
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="queen">Queen</option>
                <option value="king">King</option>
                <option value="twin">Twin</option>
                <option value="bunk">Bunk</option>
                <option value="sofa_bed">Sofa bed</option>
                <option value="air_mattress">air mattress</option>
              </select>
            </div>

            {errors.bedType && (
              <p className="mt-2 text-xs text-red-500">
                {errors.bedType.message}
              </p>
            )}
          </div>

          {/* CAPACITY */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Capacity
            </label>

            <div className="relative">
              <Users
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600"
              />

              <input
                type="number"
                min="1"
                placeholder="e.g. 4"
                className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
                {...register("capacity", {
                  valueAsNumber: true,
                  required: "Capacity is required",
                  min: {
                    value: 1,
                    message: "Minimum capacity is 1",
                  },
                  validate: (value) =>
                    Number.isInteger(value) || "Invalid capacity",
                })}
              />
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Maximum number of guests.
            </p>

            {errors.capacity && (
              <p className="mt-2 text-xs text-red-500">
                {errors.capacity.message}
              </p>
            )}
          </div>

          {/* PRICE */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Price Per Night
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-yellow-600">
                $
              </span>

              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g. 250.00"
                className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
                {...register("price", {
                  valueAsNumber: true,
                  required: "Price is required",
                  min: {
                    value: 0,
                    message: "Price cannot be negative",
                  },
                  validate: (value) =>
                    Number.isFinite(value) || "Invalid price",
                })}
              />
            </div>

            {errors.price && (
              <p className="mt-2 text-xs text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* MAX CHILDREN */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Maximum Children
            </label>

            <input
              type="number"
              min="0"
              placeholder="e.g. 2"
              className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
              {...register("allowedChildren", {
                valueAsNumber: true,
                required: "Maximum children is required",
                min: {
                  value: 0,
                  message: "Cannot be negative",
                },
                validate: (value) =>
                  Number.isInteger(value) || "Invalid number",
              })}
            />

            <p className="mt-2 text-xs text-gray-400">
              Maximum number of children allowed.
            </p>

            {errors.allowedChildren && (
              <p className="mt-2 text-xs text-red-500">
                {errors.allowedChildren.message}
              </p>
            )}
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>

          <textarea
            rows={5}
            placeholder="Describe the room, its atmosphere, view, and features..."
            className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
            {...register("description", {
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Minimum 10 characters",
              },
            })}
          />

          {errors.description && (
            <p className="mt-2 text-xs text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>
      </section>

      {/* AMENITIES */}
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Amenities</h2>

          <p className="mt-1 text-sm text-gray-500">
            Select everything available in this room.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {amenitiesList.map((amenity) => {
            const selected = selectedAmenities.includes(amenity);

            return (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  selected
                    ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                    : "border-gray-200 bg-gray-50 text-gray-600 hover:border-yellow-300"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    selected
                      ? "border-yellow-500 bg-yellow-500 text-white"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {selected && <Check size={13} />}
                </span>

                {amenity}
              </button>
            );
          })}
        </div>
      </section>

      {/* IMAGES */}
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Room Images</h2>

          <p className="mt-1 text-sm text-gray-500">
            Upload high-quality images of the room.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {/* ADD IMAGE */}
          {images.length < 6 && (
            <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 transition hover:border-yellow-500 hover:bg-yellow-50 hover:text-yellow-600">
              <ImagePlus size={28} />

              <span className="mt-2 text-sm font-medium">Add Images</span>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImages}
                className="hidden"
              />
            </label>
          )}

          {/* IMAGE PREVIEWS */}
          {images.map((image, index) => (
            <div
              key={image}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100"
            >
              <Image
                src={image}
                alt={`Room image ${index + 1}`}
                fill
                unoptimized
                className="object-cover"
              />

              {/* DELETE BUTTON */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm cursor-pointer transition hover:bg-red-500 group-hover:opacity-100"
                aria-label="Delete image"
              >
                <Trash2 size={17} />
              </button>

              {/* MAIN IMAGE */}
              {index === 0 && (
                <div className="absolute bottom-3 left-3 rounded-full bg-yellow-500 px-3 py-1 text-xs font-semibold text-black">
                  Main Image
                </div>
              )}
            </div>
          ))}
        </div>

        {imageError && (
          <p className="mt-2 text-xs text-red-500">{imageError}</p>
        )}
      </section>

      {/* ACTIONS */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/admin/rooms"
          className="flex h-14 items-center justify-center rounded-2xl border border-gray-200 bg-white px-8 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-yellow-500 px-8 text-sm font-semibold text-black cursor-pointer transition hover:bg-yellow-400 disabled:opacity-50"
        >
          <Plus size={18} />
          {isLoading ? "Creating..." : "Create Room"}
        </button>
      </div>
    </form>
  );
}
