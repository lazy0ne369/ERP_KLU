import React, { useState } from "react";
import {
  Cog6ToothIcon,
  BellIcon,
  ShieldCheckIcon,
  PaintBrushIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  KeyIcon,
  UserCircleIcon,
  SunIcon,
  MoonIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "../contexts/ThemeContext";

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("appearance");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    examResults: true,
    attendance: true,
    fees: true,
    announcements: true,
  });

  const sections = [
    { id: "appearance", name: "Appearance", icon: PaintBrushIcon },
    { id: "notifications", name: "Notifications", icon: BellIcon },
    { id: "privacy", name: "Privacy & Security", icon: ShieldCheckIcon },
    { id: "language", name: "Language", icon: GlobeAltIcon },
    { id: "devices", name: "Devices", icon: DevicePhoneMobileIcon },
    { id: "account", name: "Account", icon: UserCircleIcon },
  ];

  const languages = [
    { code: "en", name: "English", native: "English" },
    { code: "hi", name: "Hindi", native: "हिन्दी" },
    { code: "te", name: "Telugu", native: "తెలుగు" },
    { code: "ta", name: "Tamil", native: "தமிழ்" },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState("en");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-64 shrink-0">
          <nav className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <section.icon className="h-5 w-5" />
                {section.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            {activeSection === "appearance" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Appearance
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Customize how the application looks on your device
                  </p>
                </div>

                {/* Theme Selection */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Theme
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      onClick={() => theme === "dark" && toggleTheme()}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        theme === "light"
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <SunIcon className="h-6 w-6 text-orange-500" />
                        {theme === "light" && (
                          <CheckIcon className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-left">
                        Light
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-left">
                        Light theme for daytime use
                      </p>
                    </button>

                    <button
                      onClick={() => theme === "light" && toggleTheme()}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        theme === "dark"
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <MoonIcon className="h-6 w-6 text-blue-500" />
                        {theme === "dark" && (
                          <CheckIcon className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-left">
                        Dark
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-left">
                        Dark theme for nighttime use
                      </p>
                    </button>

                    <button className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <Cog6ToothIcon className="h-6 w-6 text-gray-500" />
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-left">
                        System
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-left">
                        Match system settings
                      </p>
                    </button>
                  </div>
                </div>

                {/* Accent Color */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Accent Color
                  </h3>
                  <div className="flex gap-3">
                    {["blue", "purple", "green", "orange", "pink"].map(
                      (color) => (
                        <button
                          key={color}
                          className={`w-10 h-10 rounded-full bg-${color}-500 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-800 ${
                            color === "blue"
                              ? "ring-blue-500"
                              : "ring-transparent"
                          } transition-all hover:scale-110`}
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Notifications
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Choose what notifications you receive
                  </p>
                </div>

                {/* Notification Channels */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Notification Channels
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        key: "email",
                        label: "Email Notifications",
                        description: "Receive notifications via email",
                      },
                      {
                        key: "push",
                        label: "Push Notifications",
                        description: "Receive browser push notifications",
                      },
                      {
                        key: "sms",
                        label: "SMS Notifications",
                        description: "Receive important alerts via SMS",
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {item.label}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.description}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setNotifications({
                              ...notifications,
                              [item.key]:
                                !notifications[
                                  item.key as keyof typeof notifications
                                ],
                            })
                          }
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            notifications[
                              item.key as keyof typeof notifications
                            ]
                              ? "bg-blue-600"
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                              notifications[
                                item.key as keyof typeof notifications
                              ]
                                ? "translate-x-6"
                                : ""
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notification Types */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Notification Types
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        key: "examResults",
                        label: "Exam Results",
                        description: "Get notified when results are published",
                      },
                      {
                        key: "attendance",
                        label: "Attendance Alerts",
                        description: "Low attendance warnings",
                      },
                      {
                        key: "fees",
                        label: "Fee Reminders",
                        description: "Payment due date reminders",
                      },
                      {
                        key: "announcements",
                        label: "Announcements",
                        description: "Important university announcements",
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {item.label}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.description}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setNotifications({
                              ...notifications,
                              [item.key]:
                                !notifications[
                                  item.key as keyof typeof notifications
                                ],
                            })
                          }
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            notifications[
                              item.key as keyof typeof notifications
                            ]
                              ? "bg-blue-600"
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                              notifications[
                                item.key as keyof typeof notifications
                              ]
                                ? "translate-x-6"
                                : ""
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === "privacy" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Privacy & Security
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Manage your security settings
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <KeyIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Change Password
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Last changed 30 days ago
                    </p>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      Update Password
                    </button>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <ShieldCheckIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Two-Factor Authentication
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                      Enable 2FA
                    </button>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                      Login History
                    </h3>
                    <div className="space-y-2 text-sm">
                      {[
                        {
                          device: "Chrome on Windows",
                          time: "Today, 10:30 AM",
                          location: "Vijayawada, India",
                        },
                        {
                          device: "Mobile App on Android",
                          time: "Yesterday, 8:15 PM",
                          location: "Vijayawada, India",
                        },
                        {
                          device: "Chrome on Windows",
                          time: "Jan 15, 2:00 PM",
                          location: "Guntur, India",
                        },
                      ].map((login, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600 last:border-0"
                        >
                          <div>
                            <p className="text-gray-900 dark:text-white">
                              {login.device}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400">
                              {login.location}
                            </p>
                          </div>
                          <span className="text-gray-500 dark:text-gray-400">
                            {login.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "language" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Language
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Choose your preferred language
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        selectedLanguage === lang.code
                          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {lang.name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {lang.native}
                          </p>
                        </div>
                        {selectedLanguage === lang.code && (
                          <CheckIcon className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "devices" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Devices
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Manage devices connected to your account
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      name: "Chrome on Windows",
                      type: "Desktop",
                      current: true,
                      lastActive: "Now",
                    },
                    {
                      name: "KLERP App on Android",
                      type: "Mobile",
                      current: false,
                      lastActive: "2 hours ago",
                    },
                    {
                      name: "Safari on iPhone",
                      type: "Mobile",
                      current: false,
                      lastActive: "1 day ago",
                    },
                  ].map((device, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <DevicePhoneMobileIcon className="h-8 w-8 text-gray-400" />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900 dark:text-white">
                              {device.name}
                            </p>
                            {device.current && (
                              <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {device.type} • {device.lastActive}
                          </p>
                        </div>
                      </div>
                      {!device.current && (
                        <button className="text-red-600 dark:text-red-400 text-sm font-medium hover:text-red-700 dark:hover:text-red-300">
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "account" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Account
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Manage your account information
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-4">
                      Account Information
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">
                          Student ID
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          2200032569
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">
                          Email
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          2200032569@kluniversity.in
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">
                          Account Created
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          Aug 15, 2022
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <h3 className="font-medium text-red-900 dark:text-red-300 mb-2">
                      Danger Zone
                    </h3>
                    <p className="text-sm text-red-700 dark:text-red-400 mb-4">
                      These actions are irreversible. Please be careful.
                    </p>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
                      Deactivate Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
