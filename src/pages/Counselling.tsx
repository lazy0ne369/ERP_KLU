import React, { useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  CalendarIcon,
  ClockIcon,
  UserCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  PhoneIcon,
  VideoCameraIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

interface Counselor {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experience: string;
  rating: number;
  available: boolean;
  nextSlot: string;
  image: string;
}

interface Appointment {
  id: string;
  counselor: string;
  date: string;
  time: string;
  type: "in-person" | "video" | "phone";
  status: "scheduled" | "completed" | "cancelled";
  topic: string;
}

const counselors: Counselor[] = [
  {
    id: "1",
    name: "Dr. Priya Sharma",
    specialization: "Academic Counseling",
    qualification: "Ph.D. Psychology",
    experience: "10 years",
    rating: 4.9,
    available: true,
    nextSlot: "Today, 3:00 PM",
    image: "PS",
  },
  {
    id: "2",
    name: "Dr. Rajesh Kumar",
    specialization: "Career Guidance",
    qualification: "M.Phil. Counseling",
    experience: "8 years",
    rating: 4.7,
    available: true,
    nextSlot: "Tomorrow, 10:00 AM",
    image: "RK",
  },
  {
    id: "3",
    name: "Ms. Sunita Reddy",
    specialization: "Mental Health",
    qualification: "M.A. Clinical Psychology",
    experience: "6 years",
    rating: 4.8,
    available: false,
    nextSlot: "Jan 22, 2:00 PM",
    image: "SR",
  },
  {
    id: "4",
    name: "Dr. Venkat Rao",
    specialization: "Stress Management",
    qualification: "Ph.D. Behavioral Science",
    experience: "12 years",
    rating: 4.9,
    available: true,
    nextSlot: "Today, 5:00 PM",
    image: "VR",
  },
];

const appointments: Appointment[] = [
  {
    id: "1",
    counselor: "Dr. Priya Sharma",
    date: "2025-01-20",
    time: "3:00 PM",
    type: "video",
    status: "scheduled",
    topic: "Academic stress management",
  },
  {
    id: "2",
    counselor: "Dr. Rajesh Kumar",
    date: "2025-01-10",
    time: "11:00 AM",
    type: "in-person",
    status: "completed",
    topic: "Career path discussion",
  },
  {
    id: "3",
    counselor: "Ms. Sunita Reddy",
    date: "2025-01-05",
    time: "2:00 PM",
    type: "phone",
    status: "completed",
    topic: "General wellness check",
  },
];

const Counselling: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "counselors" | "appointments" | "resources"
  >("counselors");
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(
    null,
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <VideoCameraIcon className="h-4 w-4" />;
      case "phone":
        return <PhoneIcon className="h-4 w-4" />;
      default:
        return <MapPinIcon className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            <ClockIcon className="w-3.5 h-3.5 mr-1" />
            Scheduled
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircleIcon className="w-3.5 h-3.5 mr-1" />
            Completed
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
            <XCircleIcon className="w-3.5 h-3.5 mr-1" />
            Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Counselling
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Book sessions with professional counselors
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Book Appointment
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <UserCircleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Counselors
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {counselors.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Sessions Done
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {appointments.filter((a) => a.status === "completed").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Upcoming
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {appointments.filter((a) => a.status === "scheduled").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <ClockIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Available Now
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {counselors.filter((c) => c.available).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {[
              { id: "counselors", name: "Counselors", icon: UserCircleIcon },
              {
                id: "appointments",
                name: "My Appointments",
                icon: CalendarIcon,
              },
              {
                id: "resources",
                name: "Self-Help Resources",
                icon: ChatBubbleLeftRightIcon,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "counselors" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {counselors.map((counselor) => (
                <div
                  key={counselor.id}
                  className={`p-4 rounded-xl border transition-all ${
                    selectedCounselor?.id === counselor.id
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                      {counselor.image}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {counselor.name}
                        </h3>
                        {counselor.available && (
                          <span className="w-2 h-2 bg-green-500 rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        {counselor.specialization}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {counselor.qualification} • {counselor.experience}
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {counselor.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-gray-500 dark:text-gray-400">
                        Next Available:
                      </span>
                      <span className="ml-2 font-medium text-gray-900 dark:text-white">
                        {counselor.nextSlot}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedCounselor(counselor)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Book Session
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "appointments" && (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 rounded-xl border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          apt.status === "scheduled"
                            ? "bg-blue-100 dark:bg-blue-900/30"
                            : apt.status === "completed"
                              ? "bg-green-100 dark:bg-green-900/30"
                              : "bg-gray-100 dark:bg-gray-700"
                        }`}
                      >
                        <ChatBubbleLeftRightIcon
                          className={`h-6 w-6 ${
                            apt.status === "scheduled"
                              ? "text-blue-600 dark:text-blue-400"
                              : apt.status === "completed"
                                ? "text-green-600 dark:text-green-400"
                                : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {apt.counselor}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {apt.topic}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="h-4 w-4" />
                            {new Date(apt.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <ClockIcon className="h-4 w-4" />
                            {apt.time}
                          </span>
                          <span className="flex items-center gap-1">
                            {getTypeIcon(apt.type)}
                            {apt.type.charAt(0).toUpperCase() +
                              apt.type.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(apt.status)}
                      {apt.status === "scheduled" && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          Join
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "resources" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "Managing Exam Stress",
                  category: "Academic",
                  reads: 245,
                },
                {
                  title: "Building Self-Confidence",
                  category: "Personal Growth",
                  reads: 189,
                },
                {
                  title: "Time Management Tips",
                  category: "Productivity",
                  reads: 312,
                },
                {
                  title: "Dealing with Homesickness",
                  category: "Emotional",
                  reads: 156,
                },
                {
                  title: "Healthy Study Habits",
                  category: "Academic",
                  reads: 278,
                },
                {
                  title: "Mindfulness Techniques",
                  category: "Mental Health",
                  reads: 198,
                },
              ].map((resource, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
                >
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs rounded-full">
                    {resource.category}
                  </span>
                  <h3 className="font-semibold text-gray-900 dark:text-white mt-3 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {resource.reads} students found this helpful
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Counselling;
