import React, { useState } from "react";
import {
  UserGroupIcon,
  CalendarIcon,
  MapPinIcon,
  ClockIcon,
  UserPlusIcon,
  TrophyIcon,
  HeartIcon,
  AcademicCapIcon,
  MusicalNoteIcon,
  ComputerDesktopIcon,
  CameraIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";

interface Club {
  id: string;
  name: string;
  category: string;
  description: string;
  members: number;
  icon: React.ElementType;
  color: string;
  events: number;
  isJoined: boolean;
}

interface Event {
  id: string;
  title: string;
  club: string;
  date: string;
  time: string;
  venue: string;
  type: "workshop" | "competition" | "meetup" | "fest";
  isRegistered: boolean;
}

const clubs: Club[] = [
  {
    id: "1",
    name: "Coding Club",
    category: "Technical",
    description:
      "Learn programming, participate in hackathons, and build projects together",
    members: 450,
    icon: ComputerDesktopIcon,
    color: "blue",
    events: 12,
    isJoined: true,
  },
  {
    id: "2",
    name: "Music Society",
    category: "Cultural",
    description:
      "Express yourself through music - vocals, instruments, and compositions",
    members: 280,
    icon: MusicalNoteIcon,
    color: "purple",
    events: 8,
    isJoined: false,
  },
  {
    id: "3",
    name: "Photography Club",
    category: "Creative",
    description:
      "Capture moments, learn photography techniques, and showcase your work",
    members: 220,
    icon: CameraIcon,
    color: "orange",
    events: 6,
    isJoined: true,
  },
  {
    id: "4",
    name: "Literary Club",
    category: "Cultural",
    description: "Poetry, debates, creative writing, and public speaking",
    members: 180,
    icon: BookOpenIcon,
    color: "green",
    events: 10,
    isJoined: false,
  },
  {
    id: "5",
    name: "NSS",
    category: "Social",
    description:
      "National Service Scheme - Contribute to society through various initiatives",
    members: 500,
    icon: HeartIcon,
    color: "red",
    events: 15,
    isJoined: true,
  },
  {
    id: "6",
    name: "IEEE Student Branch",
    category: "Technical",
    description:
      "IEEE activities, technical workshops, and industry connections",
    members: 320,
    icon: AcademicCapIcon,
    color: "indigo",
    events: 9,
    isJoined: false,
  },
];

const events: Event[] = [
  {
    id: "1",
    title: "Code Sprint 2025",
    club: "Coding Club",
    date: "2025-01-25",
    time: "10:00 AM",
    venue: "Computer Lab Complex",
    type: "competition",
    isRegistered: true,
  },
  {
    id: "2",
    title: "Photography Workshop",
    club: "Photography Club",
    date: "2025-01-22",
    time: "3:00 PM",
    venue: "Seminar Hall B",
    type: "workshop",
    isRegistered: true,
  },
  {
    id: "3",
    title: "Annual Music Fest",
    club: "Music Society",
    date: "2025-02-05",
    time: "6:00 PM",
    venue: "Main Auditorium",
    type: "fest",
    isRegistered: false,
  },
  {
    id: "4",
    title: "Blood Donation Camp",
    club: "NSS",
    date: "2025-01-28",
    time: "9:00 AM",
    venue: "University Ground",
    type: "meetup",
    isRegistered: true,
  },
  {
    id: "5",
    title: "Debate Competition",
    club: "Literary Club",
    date: "2025-01-30",
    time: "2:00 PM",
    venue: "Conference Hall",
    type: "competition",
    isRegistered: false,
  },
];

const Clubs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "clubs" | "events" | "my-activities"
  >("clubs");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...new Set(clubs.map((c) => c.category))];
  const joinedClubs = clubs.filter((c) => c.isJoined);

  const filteredClubs =
    selectedCategory === "all"
      ? clubs
      : clubs.filter((c) => c.category === selectedCategory);

  const getEventTypeBadge = (type: string) => {
    const styles = {
      workshop:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      competition:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
      meetup:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      fest: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    };
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${styles[type as keyof typeof styles]}`}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </span>
    );
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Clubs & Activities
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Explore clubs, join activities, and develop your skills
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <UserGroupIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-900 dark:text-blue-300">
              {joinedClubs.length} Clubs Joined
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <UserGroupIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Clubs
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {clubs.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Upcoming Events
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {events.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <TrophyIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Events Participated
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                8
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AcademicCapIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Activity Points
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                125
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
              { id: "clubs", name: "All Clubs", icon: UserGroupIcon },
              { id: "events", name: "Upcoming Events", icon: CalendarIcon },
              { id: "my-activities", name: "My Activities", icon: TrophyIcon },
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
          {activeTab === "clubs" && (
            <div className="space-y-6">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>

              {/* Clubs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredClubs.map((club) => (
                  <div
                    key={club.id}
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className={`p-3 bg-${club.color}-100 dark:bg-${club.color}-900/30 rounded-xl`}
                      >
                        <club.icon
                          className={`h-6 w-6 text-${club.color}-600 dark:text-${club.color}-400`}
                        />
                      </div>
                      {club.isJoined && (
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs font-medium rounded-full">
                          Joined
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {club.name}
                    </h3>
                    <span className="inline-block px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded mb-2">
                      {club.category}
                    </span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {club.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <UserGroupIcon className="h-4 w-4" />
                        {club.members} Members
                      </span>
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="h-4 w-4" />
                        {club.events} Events
                      </span>
                    </div>
                    <button
                      className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        club.isJoined
                          ? "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {club.isJoined ? "View Club" : "Join Club"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "events" && (
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-center min-w-[60px] p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {new Date(event.date).getDate()}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {event.title}
                        </h3>
                        {getEventTypeBadge(event.type)}
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {event.club}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="h-4 w-4" />
                          {formatDate(event.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <ClockIcon className="h-4 w-4" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPinIcon className="h-4 w-4" />
                          {event.venue}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      event.isRegistered
                        ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {event.isRegistered ? (
                      <>
                        <span>✓</span> Registered
                      </>
                    ) : (
                      <>
                        <UserPlusIcon className="h-4 w-4" /> Register
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "my-activities" && (
            <div className="space-y-6">
              {/* Joined Clubs */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  My Clubs
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {joinedClubs.map((club) => (
                    <div
                      key={club.id}
                      className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-center gap-3"
                    >
                      <div
                        className={`p-2 bg-${club.color}-100 dark:bg-${club.color}-900/30 rounded-lg`}
                      >
                        <club.icon
                          className={`h-5 w-5 text-${club.color}-600 dark:text-${club.color}-400`}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {club.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Member since Jan 2024
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity History */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Recent Activities
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      event: "Hackathon 2024",
                      club: "Coding Club",
                      date: "Dec 2024",
                      points: 25,
                    },
                    {
                      event: "Photography Exhibition",
                      club: "Photography Club",
                      date: "Nov 2024",
                      points: 15,
                    },
                    {
                      event: "Blood Donation Camp",
                      club: "NSS",
                      date: "Oct 2024",
                      points: 20,
                    },
                    {
                      event: "Code Sprint",
                      club: "Coding Club",
                      date: "Sep 2024",
                      points: 15,
                    },
                  ].map((activity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {activity.event}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {activity.club} • {activity.date}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded-full text-sm font-medium">
                        +{activity.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Clubs;
