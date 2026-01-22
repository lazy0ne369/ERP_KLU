import React, { useState } from "react";
import {
  CalendarDaysIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

interface AttendanceRecord {
  subject: string;
  code: string;
  faculty: string;
  totalClasses: number;
  attended: number;
  percentage: number;
  status: "safe" | "warning" | "danger";
}

interface DayAttendance {
  date: string;
  day: string;
  records: {
    subject: string;
    time: string;
    status: "present" | "absent" | "holiday" | "no-class";
  }[];
}

// Demo data - Synced with KLERP (Sohan Kumar Sahu - 2400031488)
const attendanceData: AttendanceRecord[] = [
  {
    subject: "Perception and Computer Vision in Autonomous Systems",
    code: "24CS08EF",
    faculty: "Dr. Ramesh Kumar",
    totalClasses: 14,
    attended: 14,
    percentage: 100,
    status: "safe",
  },
  {
    subject: "Probability and Statistics",
    code: "24MT2019",
    faculty: "Prof. Meera Singh",
    totalClasses: 12,
    attended: 12,
    percentage: 100,
    status: "safe",
  },
  {
    subject: "Design and Analysis of Algorithms",
    code: "24CS2203",
    faculty: "Dr. Anand Reddy",
    totalClasses: 16,
    attended: 16,
    percentage: 100,
    status: "safe",
  },
  {
    subject: "Natural Language Processing",
    code: "24CS2258F",
    faculty: "Prof. Lakshmi Devi",
    totalClasses: 12,
    attended: 12,
    percentage: 100,
    status: "safe",
  },
  {
    subject: "Cloud Infrastructure and Services",
    code: "24CS2204E",
    faculty: "Dr. Venkat Rao",
    totalClasses: 24,
    attended: 24,
    percentage: 100,
    status: "safe",
  },
  {
    subject: "Full Stack Application Development",
    code: "24SDCS02E",
    faculty: "Dr. Sunitha P",
    totalClasses: 10,
    attended: 10,
    percentage: 100,
    status: "safe",
  },
];

const recentAttendance: DayAttendance[] = [
  {
    date: "Jan 22, 2026",
    day: "Wednesday",
    records: [
      { subject: "CS301", time: "09:00 AM", status: "present" },
      { subject: "CS302", time: "10:30 AM", status: "present" },
      { subject: "CS303", time: "02:00 PM", status: "absent" },
      { subject: "CS304", time: "03:30 PM", status: "present" },
    ],
  },
  {
    date: "Jan 21, 2026",
    day: "Tuesday",
    records: [
      { subject: "CS305", time: "09:00 AM", status: "present" },
      { subject: "MA301", time: "10:30 AM", status: "present" },
      { subject: "CS301", time: "02:00 PM", status: "present" },
    ],
  },
  {
    date: "Jan 20, 2026",
    day: "Monday",
    records: [
      { subject: "CS302", time: "09:00 AM", status: "present" },
      { subject: "CS303", time: "10:30 AM", status: "present" },
      { subject: "CS304", time: "02:00 PM", status: "absent" },
      { subject: "CS305", time: "03:30 PM", status: "present" },
    ],
  },
];

const Attendance: React.FC = () => {
  const [view, setView] = useState<"overview" | "detailed">("overview");

  const overallAttendance = Math.round(
    attendanceData.reduce((sum, a) => sum + a.percentage, 0) /
      attendanceData.length,
  );

  const safeCount = attendanceData.filter((a) => a.status === "safe").length;
  const warningCount = attendanceData.filter(
    (a) => a.status === "warning",
  ).length;
  const dangerCount = attendanceData.filter(
    (a) => a.status === "danger",
  ).length;

  const getStatusColor = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "safe":
        return "text-green-600 bg-green-50 border-green-200";
      case "warning":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "danger":
        return "text-red-600 bg-red-50 border-red-200";
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 85) return "bg-green-500";
    if (percentage >= 75) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
          <p className="text-gray-500 mt-1">
            Track your class attendance across all subjects
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
          <button
            onClick={() => setView("overview")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === "overview"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setView("detailed")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === "detailed"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Detailed
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <ChartBarIcon className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{overallAttendance}%</span>
          </div>
          <p className="mt-2 text-blue-100 text-sm">Overall Attendance</p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <CheckCircleIcon className="w-8 h-8 text-green-500" />
            <span className="text-3xl font-bold text-gray-900">
              {safeCount}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Safe (&gt;85%)</p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <ExclamationTriangleIcon className="w-8 h-8 text-yellow-500" />
            <span className="text-3xl font-bold text-gray-900">
              {warningCount}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Warning (75-85%)</p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <XCircleIcon className="w-8 h-8 text-red-500" />
            <span className="text-3xl font-bold text-gray-900">
              {dangerCount}
            </span>
          </div>
          <p className="mt-2 text-gray-500 text-sm">Danger (&lt;75%)</p>
        </div>
      </div>

      {view === "overview" ? (
        /* Subject-wise Attendance Cards */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              Subject-wise Attendance
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {attendanceData.map((record, index) => (
              <div
                key={index}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {record.code}
                      </span>
                      <h3 className="font-medium text-gray-900">
                        {record.subject}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Faculty: {record.faculty}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Classes</p>
                      <p className="font-medium text-gray-900">
                        {record.attended}/{record.totalClasses}
                      </p>
                    </div>
                    <div className="w-32">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          {record.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(record.percentage)}`}
                          style={{ width: `${record.percentage}%` }}
                        />
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                        record.status,
                      )}`}
                    >
                      {record.status.charAt(0).toUpperCase() +
                        record.status.slice(1)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Detailed Day-wise View */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Attendance
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {recentAttendance.map((day, index) => (
              <div key={index} className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <CalendarDaysIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{day.day}</p>
                    <p className="text-sm text-gray-500">{day.date}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 ml-10">
                  {day.records.map((record, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border ${
                        record.status === "present"
                          ? "bg-green-50 border-green-200"
                          : record.status === "absent"
                            ? "bg-red-50 border-red-200"
                            : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">
                          {record.subject}
                        </span>
                        {record.status === "present" ? (
                          <CheckCircleIcon className="w-5 h-5 text-green-600" />
                        ) : record.status === "absent" ? (
                          <XCircleIcon className="w-5 h-5 text-red-600" />
                        ) : null}
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                        <ClockIcon className="w-4 h-4" />
                        {record.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Tips */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
        <div className="flex items-start gap-4">
          <ExclamationTriangleIcon className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-800">
              Attendance Requirement
            </h3>
            <p className="text-amber-700 text-sm mt-1">
              You need minimum 75% attendance to be eligible for semester
              examinations. Subjects below 75% are marked in{" "}
              <span className="font-medium">red</span>. Contact your faculty
              advisor for any attendance-related concerns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
