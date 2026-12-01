"use client";

import { useState } from "react";
import {
  UserRound,
  Lock,
  Bell,
  Shield,
  Camera,
  Mail,
  Phone,
  Save,
  Eye,
  EyeOff,
  Globe,
  Monitor,
  Smartphone,
  LogOut,
  Check,
} from "lucide-react";

type Tab = "profile" | "security" | "notifications" | "preferences";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "Admin",
    lastName: "User",
    email: "admin@luxuryhotel.com",
    phone: "+20 123 456 7890",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    bookingUpdates: true,
    cancellations: true,
    guestReviews: true,
    accountActivity: true,
    emailNotifications: true,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    theme: "Light",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "preferences", label: "Preferences", icon: Monitor },
  ] as const;

  const inputClass =
    "w-full rounded-xl border border-[#e9e5dc] bg-white px-4 py-3 text-sm text-[#172a35] outline-none transition placeholder:text-gray-400 focus:border-[#c5a45b] focus:ring-2 focus:ring-[#c5a45b]/10";

  const labelClass = "mb-2 block text-sm font-medium text-[#172a35]";

  const updateProfile = (key: keyof typeof profile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const updatePassword = (key: keyof typeof password, value: string) => {
    setPassword((prev) => ({ ...prev, [key]: value }));
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    // Connect to your profile/settings API.
    console.log({
      profile,
      password,
      notifications,
      preferences,
    });
  };

  const Toggle = ({
    enabled,
    onChange,
  }: {
    enabled: boolean;
    onChange: () => void;
  }) => (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        enabled ? "bg-[#c5a45b]" : "bg-gray-200"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f8f6f2] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#c5a45b]">
              Account Management
            </p>
            <h1 className="text-3xl font-semibold text-[#172a35]">Settings</h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and account preferences.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#172a35] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#243e4b]"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-[#eeeae2] bg-white p-3">
            <div className="flex items-center gap-3 border-b border-[#f0ede7] px-3 pb-5 pt-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#172a35] text-lg font-semibold text-[#d5b56b]">
                {profile.firstName.charAt(0)}
                {profile.lastName.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#172a35]">
                  {profile.firstName} {profile.lastName}
                </p>
                <p className="truncate text-xs text-gray-400">Administrator</p>
              </div>
            </div>

            <p className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Account
            </p>

            <div className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      isActive
                        ? "bg-[#f7f3e9] text-[#a88743]"
                        : "text-gray-500 hover:bg-gray-50 hover:text-[#172a35]"
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="min-w-0">
            {/* Profile */}
            {activeTab === "profile" && (
              <section className="rounded-2xl border border-[#eeeae2] bg-white p-5 sm:p-7">
                <div className="mb-7">
                  <h2 className="text-lg font-semibold text-[#172a35]">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Update your profile details and contact information.
                  </p>
                </div>

                <div className="mb-8 flex items-center gap-5">
                  <div className="relative">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#172a35] text-3xl font-semibold text-[#d5b56b]">
                      {profile.firstName.charAt(0)}
                      {profile.lastName.charAt(0)}
                    </div>
                    <button
                      type="button"
                      aria-label="Change profile picture"
                      className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#c5a45b] text-white transition hover:bg-[#a88743]"
                    >
                      <Camera size={15} />
                    </button>
                  </div>

                  <div>
                    <p className="font-medium text-[#172a35]">
                      Profile Picture
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      JPG or PNG. Maximum size 2MB.
                    </p>
                    <button
                      type="button"
                      className="mt-2 text-sm font-medium text-[#a88743] hover:underline"
                    >
                      Upload new photo
                    </button>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input
                      className={inputClass}
                      value={profile.firstName}
                      onChange={(e) =>
                        updateProfile("firstName", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Last Name</label>
                    <input
                      className={inputClass}
                      value={profile.lastName}
                      onChange={(e) =>
                        updateProfile("lastName", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address</label>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="email"
                        className={`${inputClass} pl-11`}
                        value={profile.email}
                        onChange={(e) => updateProfile("email", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        className={`${inputClass} pl-11`}
                        value={profile.phone}
                        onChange={(e) => updateProfile("phone", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#f0ede7] pt-6">
                  <h3 className="text-sm font-semibold text-[#172a35]">
                    Account Information
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-gray-400">Account Role</p>
                      <p className="mt-1 text-sm font-medium text-[#172a35]">
                        Administrator
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Account Status</p>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-green-700">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        Active
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <section className="rounded-2xl border border-[#eeeae2] bg-white p-5 sm:p-7">
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-[#172a35]">
                      Change Password
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Use a strong password to protect your account.
                    </p>
                  </div>

                  <div className="max-w-xl space-y-5">
                    {[
                      { key: "current", label: "Current Password" },
                      { key: "new", label: "New Password" },
                      { key: "confirm", label: "Confirm New Password" },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className={labelClass}>{field.label}</label>
                        <div className="relative">
                          <Lock
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />
                          <input
                            type={showPassword ? "text" : "password"}
                            className={`${inputClass} pl-11 pr-12`}
                            placeholder="Enter password"
                            value={password[field.key as keyof typeof password]}
                            onChange={(e) =>
                              updatePassword(
                                field.key as keyof typeof password,
                                e.target.value,
                              )
                            }
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#172a35]"
                          >
                            {showPassword ? (
                              <EyeOff size={17} />
                            ) : (
                              <Eye size={17} />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-[#eeeae2] bg-white p-5 sm:p-7">
                  <h2 className="text-lg font-semibold text-[#172a35]">
                    Active Sessions
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Devices currently signed in to your account.
                  </p>

                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#eeeae2] p-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f3e9] text-[#a88743]">
                        <Monitor size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#172a35]">
                          Windows · Chrome
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Current session
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-green-700">
                      This device
                    </span>
                  </div>
                </section>
              </div>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <section className="rounded-2xl border border-[#eeeae2] bg-white p-5 sm:p-7">
                <div className="mb-7">
                  <h2 className="text-lg font-semibold text-[#172a35]">
                    Notification Preferences
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Choose which notifications you want to receive.
                  </p>
                </div>

                <div className="divide-y divide-[#f0ede7]">
                  {[
                    {
                      key: "bookingUpdates",
                      title: "New Bookings",
                      description: "When a guest makes a new reservation.",
                    },
                    {
                      key: "cancellations",
                      title: "Booking Cancellations",
                      description: "When a reservation is cancelled.",
                    },
                    {
                      key: "guestReviews",
                      title: "Guest Reviews",
                      description: "When a guest submits a review.",
                    },
                    {
                      key: "accountActivity",
                      title: "Account Activity",
                      description: "Important security and account updates.",
                    },
                    {
                      key: "emailNotifications",
                      title: "Email Notifications",
                      description: "Receive notifications through email.",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-5 py-5"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#172a35]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.description}
                        </p>
                      </div>
                      <Toggle
                        enabled={
                          notifications[item.key as keyof typeof notifications]
                        }
                        onChange={() =>
                          toggleNotification(
                            item.key as keyof typeof notifications,
                          )
                        }
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Preferences */}
            {activeTab === "preferences" && (
              <section className="rounded-2xl border border-[#eeeae2] bg-white p-5 sm:p-7">
                <div className="mb-7">
                  <h2 className="text-lg font-semibold text-[#172a35]">
                    Application Preferences
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Customize your dashboard experience.
                  </p>
                </div>

                <div className="max-w-xl space-y-6">
                  <div>
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-2">
                        <Globe size={16} />
                        Dashboard Language
                      </span>
                    </label>
                    <select
                      className={inputClass}
                      value={preferences.language}
                      onChange={(e) =>
                        setPreferences((prev) => ({
                          ...prev,
                          language: e.target.value,
                        }))
                      }
                    >
                      <option>English</option>
                      <option>Française</option>
                      <option>عربي</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-2">
                        <Monitor size={16} />
                        Appearance
                      </span>
                    </label>
                    <select
                      className={inputClass}
                      value={preferences.theme}
                      onChange={(e) =>
                        setPreferences((prev) => ({
                          ...prev,
                          theme: e.target.value,
                        }))
                      }
                    >
                      <option>Light</option>
                      <option>Dark</option>
                      <option>System</option>
                    </select>
                  </div>
                </div>
              </section>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-[#172a35] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#243e4b]"
              >
                <Check size={17} />
                Save Changes
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
