import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";

export default function CreateRoomPage() {
  return (
    <main className="min-h-screen bg-[#f8f6f2] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-8">
          <Link
            href="/admin/rooms"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-yellow-600"
          >
            <ArrowLeft size={16} />
            Back to room
          </Link>

          <h1 className="text-3xl font-semibold text-gray-900">
            Create New Room
          </h1>

          <p className="mt-2 text-gray-500">Add a new room to your hotel.</p>
        </div>

        <form className="space-y-6">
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
              {/* ROOM NUMBER */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Room Number
                </label>

                <input
                  type="text"
                  placeholder="Enter room number"
                  className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white"
                />
              </div>

              {/* ROOM TYPE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Room Type
                </label>

                <div className="relative">
                  <select
                    defaultValue=""
                    className="h-14 w-full appearance-none rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-gray-900 outline-none transition focus:border-yellow-500 focus:bg-white"
                  >
                    <option value="" disabled>
                      Select room type
                    </option>
                    <option value="delux">Delux</option>
                    <option value="superior">Superior</option>
                    <option value="suite">Suite</option>
                  </select>
                </div>
              </div>

              {/* STATUS */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Status
                </label>

                <div className="relative">
                  <select
                    defaultValue=""
                    className="h-14 w-full appearance-none rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-gray-900 outline-none transition focus:border-yellow-500 focus:bg-white"
                  >
                    <option value="" disabled>
                      Select status
                    </option>
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>
            </div>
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
              className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-yellow-500 px-8 text-sm font-semibold text-black cursor-pointer transition hover:bg-yellow-400"
            >
              <Plus size={18} />
              Create Room
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
