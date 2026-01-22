import React from "react";
import { Link } from "react-router-dom";
import {
  NewspaperIcon,
  TrophyIcon,
  PresentationChartLineIcon,
  DocumentCheckIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  ClipboardDocumentListIcon,
  ChartBarSquareIcon,
  CreditCardIcon,
  BuildingOffice2Icon,
  BookmarkSquareIcon,
  TicketIcon,
  BellIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../contexts/AuthContext";

// Quick access modules matching KLERP
const quickAccessModules = [
  {
    name: "Journals & Conferences",
    count: 0,
    icon: NewspaperIcon,
    href: "/journals",
    color: "bg-cyan-500",
    bgColor: "bg-cyan-50",
  },
  {
    name: "Awards & Recognitions",
    count: 0,
    icon: TrophyIcon,
    href: "/awards",
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    name: "Workshops & Seminars",
    count: 0,
    icon: PresentationChartLineIcon,
    href: "/workshops",
    color: "bg-green-500",
    bgColor: "bg-green-50",
  },
  {
    name: "Projects & Consultancy",
    count: 0,
    icon: DocumentCheckIcon,
    href: "/projects",
    color: "bg-blue-600",
    bgColor: "bg-blue-50",
  },
];

const academicModules = [
  {
    name: "Courses",
    icon: BookOpenIcon,
    href: "/courses",
    color: "from-blue-500 to-blue-600",
  },
  {
    name: "Time Tables",
    icon: CalendarDaysIcon,
    href: "/timetable",
    color: "from-purple-500 to-purple-600",
  },
  {
    name: "Attendance",
    icon: ClipboardDocumentListIcon,
    href: "/attendance",
    color: "from-green-500 to-green-600",
  },
  {
    name: "My CGPA",
    icon: ChartBarSquareIcon,
    href: "/cgpa",
    color: "from-orange-500 to-orange-600",
  },
];

const servicesModules = [
  {
    name: "Fee Payments",
    icon: CreditCardIcon,
    href: "/fees",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    name: "Hostel",
    icon: BuildingOffice2Icon,
    href: "/hostel",
    color: "from-pink-500 to-pink-600",
  },
  {
    name: "Library",
    icon: BookmarkSquareIcon,
    href: "/library",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    name: "Hallticket",
    icon: TicketIcon,
    href: "/hallticket",
    color: "from-red-500 to-red-600",
  },
];

const announcements = [
  {
    id: 1,
    title: "Mid-Semester Examinations Schedule Released",
    date: "Jan 22, 2026",
    type: "exam",
  },
  {
    id: 2,
    title: "Fee Payment Deadline Extended to Feb 15",
    date: "Jan 20, 2026",
    type: "fee",
  },
  {
    id: 3,
    title: "Annual Tech Fest 'Samyak' Registration Open",
    date: "Jan 18, 2026",
    type: "event",
  },
  {
    id: 4,
    title: "Library will remain closed on Jan 26",
    date: "Jan 15, 2026",
    type: "notice",
  },
];

const upcomingClasses = [
  {
    id: 1,
    course: "CS301",
    name: "Data Structures",
    time: "09:00 AM",
    room: "R-201",
    faculty: "Dr. Kumar",
  },
  {
    id: 2,
    course: "CS302",
    name: "Operating Systems",
    time: "10:30 AM",
    room: "R-105",
    faculty: "Prof. Singh",
  },
  {
    id: 3,
    course: "CS303",
    name: "Database Systems",
    time: "02:00 PM",
    room: "Lab-3",
    faculty: "Dr. Reddy",
  },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user?.name || "Student"}! 👋
            </h1>
            <p className="mt-1 text-blue-100">
              Here's what's happening in your academic journey.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-blue-100">Current Semester</p>
              <p className="text-lg font-semibold">Even Sem 2025-26</p>
            </div>
            <div className="h-12 w-px bg-blue-400/50" />
            <div className="text-right">
              <p className="text-sm text-blue-100">CGPA</p>
              <p className="text-lg font-semibold">9.38</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Research & Publications
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickAccessModules.map((module) => (
            <Link
              key={module.name}
              to={module.href}
              className="group relative bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${module.bgColor}`}>
                  <module.icon
                    className={`h-5 w-5 text-${module.color.replace("bg-", "")}`}
                    style={{
                      color: module.color.includes("cyan")
                        ? "#06b6d4"
                        : module.color.includes("blue-500")
                          ? "#3b82f6"
                          : module.color.includes("green")
                            ? "#22c55e"
                            : "#2563eb",
                    }}
                  />
                </div>
                <span className="text-2xl font-bold text-gray-900">
                  {module.count}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                {module.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Academic Quick Access */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Academics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {academicModules.map((module) => (
            <Link
              key={module.name}
              to={module.href}
              className="group relative overflow-hidden bg-gradient-to-br p-5 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200"
              style={{
                backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-90`}
              />
              <div className="relative">
                <module.icon className="h-8 w-8 text-white/90 mb-3" />
                <p className="text-sm font-semibold text-white">
                  {module.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Services Quick Access */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {servicesModules.map((module) => (
            <Link
              key={module.name}
              to={module.href}
              className="group relative overflow-hidden p-5 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-90`}
              />
              <div className="relative">
                <module.icon className="h-8 w-8 text-white/90 mb-3" />
                <p className="text-sm font-semibold text-white">
                  {module.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Row: Announcements and Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <BellIcon className="h-5 w-5 text-blue-600" />
              Announcements
            </h2>
            <Link
              to="/announcements"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div
                  className={`mt-0.5 h-2 w-2 rounded-full flex-shrink-0 ${
                    item.type === "exam"
                      ? "bg-red-500"
                      : item.type === "fee"
                        ? "bg-yellow-500"
                        : item.type === "event"
                          ? "bg-green-500"
                          : "bg-blue-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <ClockIcon className="h-5 w-5 text-blue-600" />
              Today's Schedule
            </h2>
            <Link
              to="/timetable"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Full Schedule
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-gray-50"
              >
                <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-600">
                    {cls.course}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {cls.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {cls.faculty} • Room {cls.room}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                    {cls.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
